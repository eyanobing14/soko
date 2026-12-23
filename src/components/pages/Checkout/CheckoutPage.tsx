import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch, useAuth, useCart } from "@/hooks";
import { clearCart } from "@/store/features/cartSlice";
import { orderAPI } from "@/api/OrderService";
import { refreshServerCart } from "@/utils/cartHelpers";
import { getApiErrorMessage } from "@/utils/apiError";
import { validateAddress } from "@/utils/validation";
import { IconPackage, paymentIcons } from "@/components/ui/Icons";
import Steps from "@/components/ui/Steps";
import Footer from "@/components/Footer/Footer";
import { PAYMENT_METHODS } from "@/utils/constants";
import type { Address } from "@/types";

function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { items: cartItems, total: cartTotal } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<0 | 1>(0);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [error, setError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phoneNumber: "",
    country: "RD Congo",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth/login");
      return;
    }
    let active = true;
    const load = async () => {
      let items = cartItems;
      try {
        items = await refreshServerCart(dispatch);
      } catch {
        // Panier serveur indisponible : on garde l'etat local
      }
      if (!active) return;
      if (items.length === 0) {
        navigate("/cart");
        return;
      }
      try {
        const addrs = await orderAPI.getAddresses();
        if (!active) return;
        setAddresses(addrs);
        if (addrs.length > 0) setSelectedAddressId(addrs[0].id);
        else setShowNewAddress(true);
      } catch (err) {
        if (active) {
          setError(
            getApiErrorMessage(err, "Impossible de charger vos adresses.")
          );
        }
      }
    };
    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, navigate, dispatch]);

  const handleCreateAddress = async () => {
    setAddressError("");
    const validationError = validateAddress(newAddress);
    if (validationError) {
      setAddressError(validationError);
      return;
    }
    setIsSavingAddress(true);
    try {
      const addr = await orderAPI.createAddress(newAddress);
      setAddresses([...addresses, addr]);
      setSelectedAddressId(addr.id);
      setShowNewAddress(false);
    } catch (err) {
      setAddressError(
        getApiErrorMessage(err, "Impossible d'enregistrer l'adresse.")
      );
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handleCheckout = async () => {
    setError("");
    if (!selectedAddressId) {
      setError("Veuillez sélectionner une adresse de livraison.");
      return;
    }
    setIsProcessing(true);
    try {
      const order = await orderAPI.checkout({
        addressId: selectedAddressId,
        paymentMethod,
        totalAmount: cartTotal,
        discount: 0,
        expectedDeliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        orderItemRequests: cartItems.map((item) => ({
          productId: item.product.id,
          productVariantId: item.variant.id,
          quantity: item.quantity,
        })),
      });
      dispatch(clearCart());
      navigate("/order-confirmation", { state: { orderId: order.id } });
    } catch (err) {
      setError(getApiErrorMessage(err, "Erreur lors de la commande."));
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedAddress = addresses.find((addr) => addr.id === selectedAddressId);
  const canContinue = Boolean(selectedAddressId) && !showNewAddress;
  type AddressField = keyof typeof newAddress;
  const isAddressFieldInvalid = (field: AddressField) =>
    Boolean(addressError) && !newAddress[field]?.trim();

  return (
    <div className="min-h-screen flex flex-col">
      <main id="main-content" className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            Finaliser la commande
          </h1>
          <p className="text-gray-600 mb-6">
            {checkoutStep === 0
              ? "Choisissez votre adresse de livraison, puis passez au paiement."
              : "Vérifiez votre adresse et choisissez votre moyen de paiement."}
          </p>
          <Steps
            steps={["Panier", "Livraison", "Paiement"]}
            current={checkoutStep === 0 ? 1 : 2}
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {checkoutStep === 0 && (
                <div className="border border-gray-200 rounded-2xl p-6">
                  <h2 className="text-lg font-medium text-gray-900 mb-4">
                    Adresse de livraison
                  </h2>
                  {addresses.length > 0 && !showNewAddress && (
                    <div className="space-y-3">
                      {addresses.map((addr) => (
                        <label
                          key={addr.id}
                          className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-colors ${
                            selectedAddressId === addr.id
                              ? "border-black bg-gray-50"
                              : "border-gray-200 hover:border-gray-400"
                          }`}
                        >
                          <input
                            type="radio"
                            name="address"
                            aria-label={`Livrer à ${addr.street}, ${addr.city}`}
                            checked={selectedAddressId === addr.id}
                            onChange={() => setSelectedAddressId(addr.id)}
                            className="mt-1 accent-black"
                          />
                          <div>
                            <p className="font-medium text-gray-900">
                              {addr.street}
                            </p>
                            <p className="text-sm text-gray-500">
                              {addr.city}, {addr.state} {addr.zipCode}
                            </p>
                            {addr.phoneNumber && (
                              <p className="text-sm text-gray-500">
                                {addr.phoneNumber}
                              </p>
                            )}
                          </div>
                        </label>
                      ))}
                      <button
                        type="button"
                        onClick={() => setShowNewAddress(true)}
                        className="text-sm text-gray-600 hover:text-black underline"
                      >
                        + Nouvelle adresse
                      </button>
                    </div>
                  )}
                  {showNewAddress && (
                    <form
                      noValidate
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleCreateAddress();
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-street"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          Rue
                        </label>
                        <input
                          id="checkout-street"
                          type="text"
                          placeholder="Rue"
                          aria-invalid={isAddressFieldInvalid("street") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("street")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.street}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              street: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-city"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          Ville
                        </label>
                        <input
                          id="checkout-city"
                          type="text"
                          placeholder="Ville"
                          aria-invalid={isAddressFieldInvalid("city") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("city")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.city}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              city: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-state"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          État / Province
                        </label>
                        <input
                          id="checkout-state"
                          type="text"
                          placeholder="État"
                          aria-invalid={isAddressFieldInvalid("state") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("state")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.state}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              state: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-zip"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          Code postal
                        </label>
                        <input
                          id="checkout-zip"
                          type="text"
                          placeholder="Code postal"
                          aria-invalid={isAddressFieldInvalid("zipCode") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("zipCode")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.zipCode}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              zipCode: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-country"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          Pays
                        </label>
                        <input
                          id="checkout-country"
                          type="text"
                          placeholder="Pays"
                          aria-invalid={isAddressFieldInvalid("country") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("country")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.country}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              country: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-phone"
                          className="block text-sm text-gray-600 mb-1"
                        >
                          Téléphone
                        </label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          placeholder="Téléphone"
                          aria-invalid={isAddressFieldInvalid("phoneNumber") ? true : undefined}
                          aria-describedby={
                            isAddressFieldInvalid("phoneNumber")
                              ? "checkout-address-error"
                              : undefined
                          }
                          value={newAddress.phoneNumber}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              phoneNumber: e.target.value,
                            })
                          }
                          required
                          className="w-full min-h-11 border border-gray-300 rounded-lg px-4 py-2 text-gray-700  focus:border-black aria-invalid:border-red-600"
                        />
                      </div>
                      {addressError && (
                        <p
                          id="checkout-address-error"
                          role="alert"
                          aria-live="assertive"
                          className="sm:col-span-2 text-sm text-red-700"
                        >
                          {addressError}
                        </p>
                      )}
                      <div className="col-span-1 sm:col-span-2 flex gap-2">
                        <button
                          type="submit"
                          disabled={isSavingAddress}
                          className="btn-pill btn-pill-primary px-5"
                        >
                          {isSavingAddress ? "Enregistrement..." : "Enregistrer"}
                        </button>
                        {addresses.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setShowNewAddress(false);
                              setAddressError("");
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            Annuler
                          </button>
                        )}
                      </div>
                    </form>
                  )}
                </div>
              )}

              {checkoutStep === 1 && (
                <>
                  <div className="border border-gray-200 rounded-2xl p-6">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                      <h2 className="text-lg font-medium text-gray-900">
                        Adresse de livraison
                      </h2>
                      <button
                        type="button"
                        onClick={() => setCheckoutStep(0)}
                        className="text-sm text-gray-600 hover:text-black underline"
                      >
                        Modifier l'adresse
                      </button>
                    </div>
                    {selectedAddress ? (
                      <div className="text-sm text-gray-700">
                        <p className="font-medium text-gray-900">
                          {selectedAddress.street}
                        </p>
                        <p>
                          {selectedAddress.city}, {selectedAddress.state}{" "}
                          {selectedAddress.zipCode}
                        </p>
                        {selectedAddress.country && (
                          <p>{selectedAddress.country}</p>
                        )}
                        {selectedAddress.phoneNumber && (
                          <p>{selectedAddress.phoneNumber}</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        Aucune adresse sélectionnée.
                      </p>
                    )}
                  </div>

                  <div className="border border-gray-200 rounded-2xl p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">
                      Méthode de paiement
                    </h2>
                    <div className="space-y-3">
                      {PAYMENT_METHODS.map((method) => {
                        const PaymentIcon =
                          paymentIcons[method.id] || IconPackage;
                        return (
                          <label
                            key={method.id}
                            className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-colors ${
                              paymentMethod === method.id
                                ? "border-black bg-gray-50"
                                : "border-gray-200 hover:border-gray-400"
                            }`}
                          >
                            <input
                              type="radio"
                              name="payment"
                              aria-label={`Payer par ${method.label}`}
                              checked={paymentMethod === method.id}
                              onChange={() => setPaymentMethod(method.id)}
                              className="accent-black"
                            />
                            <PaymentIcon className="w-5 h-5 text-gray-700" />
                            <span className="text-gray-700">
                              {method.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="border border-gray-200 rounded-2xl p-6 h-fit sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Résumé</h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.variant.id}
                    className="flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                        {item.product.resources?.[0]?.url ? (
                          <img
                            src={item.product.resources[0].url}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <IconPackage className="w-5 h-5 text-gray-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {item.variant.color} • {item.variant.size}
                        </p>
                        <p className="text-xs text-gray-600">
                          Quantité : {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="text-gray-900">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Livraison</span>
                  <span className="text-green-700">Gratuite</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="font-medium text-gray-900">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>
              {error && (
                <p
                  role="alert"
                  aria-live="assertive"
                  className="mt-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm"
                >
                  {error}
                </p>
              )}
              {checkoutStep === 0 ? (
                <>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                    disabled={!canContinue}
                    className="w-full mt-6 py-4 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continuer vers le paiement
                  </button>
                  {!canContinue && (
                    <p className="mt-2 text-xs text-gray-500">
                      Enregistrez ou sélectionnez une adresse pour continuer.
                    </p>
                  )}
                  <Link
                    to="/cart"
                    className="block text-center mt-4 text-sm text-gray-600 hover:text-black underline"
                  >
                    Modifier le panier
                  </Link>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={isProcessing || !selectedAddressId}
                    className="w-full mt-6 py-4 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? "Traitement..." : "Confirmer la commande"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep(0)}
                    disabled={isProcessing}
                    className="w-full mt-3 py-2 text-sm text-gray-600 hover:text-black underline disabled:opacity-50"
                  >
                    Retour à la livraison
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CheckoutPage;
