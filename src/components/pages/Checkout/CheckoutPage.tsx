import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector, useAuth } from "@/hooks";
import { selectCartItems, selectCartTotal, clearCart } from "@/store/features/cartSlice";
import { orderAPI } from "@/api/OrderService";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import { PAYMENT_METHODS } from "@/utils/constants";
import type { Address } from "@/types";

function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const cartItems = useAppSelector(selectCartItems);
  const cartTotal = useAppSelector(selectCartTotal);

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ street: "", city: "", state: "", zipCode: "", phoneNumber: "" });

  useEffect(() => {
    if (!isAuthenticated) { navigate("/auth/login"); return; }
    if (cartItems.length === 0) { navigate("/cart"); return; }
    orderAPI.getAddresses().then((addrs) => {
      setAddresses(addrs);
      if (addrs.length > 0) setSelectedAddressId(addrs[0].id);
      else setShowNewAddress(true);
    });
  }, [isAuthenticated, cartItems, navigate]);

  const handleCreateAddress = async () => {
    const addr = await orderAPI.createAddress(newAddress);
    setAddresses([...addresses, addr]);
    setSelectedAddressId(addr.id);
    setShowNewAddress(false);
  };

  const handleCheckout = async () => {
    if (!selectedAddressId) { alert("Veuillez sélectionner une adresse"); return; }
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
    } catch { alert("Erreur lors de la commande."); }
    finally { setIsProcessing(false); }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="flex-1 px-16 py-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-8">Paiement</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="border border-gray-200 rounded-2xl p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Adresse de livraison</h2>
                {addresses.length > 0 && !showNewAddress && (
                  <div className="space-y-3">
                    {addresses.map((addr) => (
                      <label key={addr.id} className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-colors ${selectedAddressId === addr.id ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-400"}`}>
                        <input type="radio" name="address" checked={selectedAddressId === addr.id} onChange={() => setSelectedAddressId(addr.id)} className="mt-1 accent-black" />
                        <div>
                          <p className="font-medium text-gray-900">{addr.street}</p>
                          <p className="text-sm text-gray-500">{addr.city}, {addr.state} {addr.zipCode}</p>
                          {addr.phoneNumber && <p className="text-sm text-gray-500">{addr.phoneNumber}</p>}
                        </div>
                      </label>
                    ))}
                    <button onClick={() => setShowNewAddress(true)} className="text-sm text-gray-500 hover:text-black underline">+ Nouvelle adresse</button>
                  </div>
                )}
                {showNewAddress && (
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Rue" value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="col-span-2 border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black" />
                    <input type="text" placeholder="Ville" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black" />
                    <input type="text" placeholder="État" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black" />
                    <input type="text" placeholder="Code postal" value={newAddress.zipCode} onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })} className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black" />
                    <input type="tel" placeholder="Téléphone" value={newAddress.phoneNumber} onChange={(e) => setNewAddress({ ...newAddress, phoneNumber: e.target.value })} className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black" />
                    <div className="col-span-2 flex gap-2">
                      <button onClick={handleCreateAddress} className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800">Enregistrer</button>
                      {addresses.length > 0 && <button onClick={() => setShowNewAddress(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Annuler</button>}
                    </div>
                  </div>
                )}
              </div>
              <div className="border border-gray-200 rounded-2xl p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Méthode de paiement</h2>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <label key={method.id} className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === method.id ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-400"}`}>
                      <input type="radio" name="payment" checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="accent-black" />
                      <span className="text-lg">{method.icon}</span>
                      <span className="text-gray-700">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="border border-gray-200 rounded-2xl p-6 h-fit sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Résumé</h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.variant.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                        <img src={item.product.resources?.[0]?.url || ""} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">${item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between"><span className="text-gray-600">Sous-total</span><span className="text-gray-900">${cartTotal}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Livraison</span><span className="text-green-600">Gratuite</span></div>
                <div className="flex justify-between border-t border-gray-200 pt-2"><span className="font-medium text-gray-900">Total</span><span className="font-medium text-gray-900">${cartTotal}</span></div>
              </div>
              <button onClick={handleCheckout} disabled={isProcessing || !selectedAddressId} className="w-full mt-6 py-4 bg-black text-white rounded-3xl text-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {isProcessing ? "Traitement..." : "Confirmer la commande"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default CheckoutPage;
