import React, { useEffect, useState } from "react";
import { orderAPI, type AddressInput } from "@/api/OrderService";
import { getApiErrorMessage } from "@/utils/apiError";
import { validateAddress } from "@/utils/validation";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Steps from "@/components/ui/Steps";
import type { Address } from "@/types";

const emptyAddress: AddressInput = {
  street: "",
  city: "",
  state: "",
  zipCode: "",
  phoneNumber: "",
  country: "RD Congo",
};

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900  focus:border-black focus:ring-1 focus:ring-black";

function ProfileAddresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<AddressInput>(emptyAddress);
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = async () => {
    try {
      const data = await orderAPI.getAddresses();
      setAddresses(data);
    } catch (err) {
      setMessage({
        text: getApiErrorMessage(err, "Impossible de charger les adresses."),
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setStep(0);
    setForm(emptyAddress);
    setFormError("");
  };

  const startAdd = () => {
    setEditingId(null);
    setStep(0);
    setForm(emptyAddress);
    setFormError("");
    setMessage(null);
    setShowForm(true);
  };

  const startEdit = (address: Address) => {
    setEditingId(address.id);
    setStep(0);
    setForm({
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      phoneNumber: address.phoneNumber || "",
      country: address.country || "RD Congo",
    });
    setFormError("");
    setMessage(null);
    setShowForm(true);
  };

  const goNext = () => {
    setFormError("");
    const validationError = validateAddress(form);
    if (validationError) {
      setFormError(validationError);
      return;
    }
    setStep(1);
  };

  const handleSubmit = async () => {
    const validationError = validateAddress(form);
    if (validationError) {
      setFormError(validationError);
      setStep(0);
      return;
    }
    setIsSaving(true);
    setFormError("");
    setMessage(null);
    try {
      if (editingId) {
        const updated = await orderAPI.updateAddress(editingId, form);
        setAddresses((prev) =>
          prev.map((a) => (a.id === editingId ? updated : a))
        );
        setMessage({ text: "Adresse mise à jour.", type: "success" });
      } else {
        const created = await orderAPI.createAddress(form);
        setAddresses((prev) => [...prev, created]);
        setMessage({ text: "Adresse ajoutée.", type: "success" });
      }
      closeForm();
    } catch (err) {
      setFormError(
        getApiErrorMessage(err, "Impossible d'enregistrer l'adresse.")
      );
      setStep(0);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!pendingDeleteId) return;
    const id = pendingDeleteId;
    setMessage(null);
    setIsDeleting(true);
    try {
      await orderAPI.deleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      setMessage({ text: "Adresse supprimée.", type: "success" });
      setPendingDeleteId(null);
    } catch (err) {
      setMessage({
        text: getApiErrorMessage(err, "Impossible de supprimer l'adresse."),
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mt-8 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-xl font-medium text-gray-800">Mes adresses</h2>
        {!showForm && (
          <button
            type="button"
            onClick={startAdd}
            className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Ajouter une adresse
          </button>
        )}
      </div>

      {message && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          aria-live={message.type === "error" ? "assertive" : "polite"}
          className={`p-3 rounded-lg mb-4 text-sm ${
            message.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </p>
      )}

      {isLoading ? (
        <p className="text-gray-600 text-sm" role="status" aria-live="polite">
          Chargement des adresses...
        </p>
      ) : addresses.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-gray-300 rounded-xl">
          <p className="text-gray-600 text-sm mb-1">
            Aucune adresse enregistrée.
          </p>
          <p className="text-gray-500 text-sm">
            Ajoutez une adresse pour livrer vos commandes.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {addresses.map((address) => (
            <li
              key={address.id}
              className="border border-gray-200 rounded-xl p-4 flex flex-wrap justify-between items-start gap-4"
            >
              <div className="text-sm">
                <p className="font-medium text-gray-900">{address.street}</p>
                <p className="text-gray-600">
                  {address.city}, {address.state} {address.zipCode}
                </p>
                {(address.country || address.phoneNumber) && (
                  <p className="text-gray-600">
                    {[address.country, address.phoneNumber]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                )}
              </div>
              <div className="flex gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => startEdit(address)}
                  aria-label={`Modifier l'adresse ${address.street}`}
                  className="text-gray-700 hover:text-black underline"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => setPendingDeleteId(address.id)}
                  aria-label={`Supprimer l'adresse ${address.street}`}
                  className="text-red-600 hover:text-red-700 underline"
                >
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={showForm}
        onClose={closeForm}
        title={editingId ? "Modifier l'adresse" : "Nouvelle adresse"}
        description="Vérifiez vos informations avant d'enregistrer."
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={closeForm}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              Annuler
            </button>
            {step === 1 && (
              <button
                type="button"
                onClick={() => {
                  setFormError("");
                  setStep(0);
                }}
                disabled={isSaving}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
              >
                Précédent
              </button>
            )}
            {step === 0 ? (
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800"
              >
                Suivant
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSaving}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 disabled:opacity-50"
              >
                {isSaving ? "Enregistrement..." : "Enregistrer l'adresse"}
              </button>
            )}
          </>
        }
      >
        <Steps steps={["Adresse", "Confirmation"]} current={step} />

        {formError && (
          <p
            role="alert"
            aria-live="assertive"
            className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4"
          >
            {formError}
          </p>
        )}

        {step === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="addr-street" className="block text-sm text-gray-700 mb-1">
                Rue
              </label>
              <input
                id="addr-street"
                type="text"
                value={form.street}
                onChange={(e) => setForm({ ...form, street: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-city" className="block text-sm text-gray-700 mb-1">
                Ville
              </label>
              <input
                id="addr-city"
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-state" className="block text-sm text-gray-700 mb-1">
                État / Province
              </label>
              <input
                id="addr-state"
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-zip" className="block text-sm text-gray-700 mb-1">
                Code postal
              </label>
              <input
                id="addr-zip"
                type="text"
                value={form.zipCode}
                onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-country" className="block text-sm text-gray-700 mb-1">
                Pays
              </label>
              <input
                id="addr-country"
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="addr-phone" className="block text-sm text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                id="addr-phone"
                type="tel"
                value={form.phoneNumber}
                onChange={(e) =>
                  setForm({ ...form, phoneNumber: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 text-sm">
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Rue</span>
              <span className="text-gray-900 text-right">{form.street}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Ville</span>
              <span className="text-gray-900 text-right">
                {form.city}, {form.state} {form.zipCode}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Pays</span>
              <span className="text-gray-900 text-right">{form.country}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Téléphone</span>
              <span className="text-gray-900 text-right">
                {form.phoneNumber || "-"}
              </span>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Supprimer cette adresse ?"
        message="Cette adresse sera supprimée définitivement."
        busy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </section>
  );
}

export default ProfileAddresses;
