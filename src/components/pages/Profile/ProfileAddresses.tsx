import React, { useEffect, useState } from "react";
import { orderAPI, type AddressInput } from "@/api/OrderService";
import { getApiErrorMessage } from "@/utils/apiError";
import { validateAddress } from "@/utils/validation";
import type { Address } from "@/types";

const emptyAddress: AddressInput = {
  street: "",
  city: "",
  state: "",
  zipCode: "",
  phoneNumber: "",
  country: "RD Congo",
};

function ProfileAddresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AddressInput>(emptyAddress);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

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

  const startAdd = () => {
    setEditingId(null);
    setForm(emptyAddress);
    setShowForm(true);
    setMessage(null);
  };

  const startEdit = (address: Address) => {
    setEditingId(address.id);
    setForm({
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      phoneNumber: address.phoneNumber || "",
      country: address.country || "RD Congo",
    });
    setShowForm(true);
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateAddress(form);
    if (validationError) {
      setMessage({ text: validationError, type: "error" });
      return;
    }
    setIsSaving(true);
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
      setShowForm(false);
      setEditingId(null);
      setForm(emptyAddress);
    } catch (err) {
      setMessage({
        text: getApiErrorMessage(err, "Impossible d'enregistrer l'adresse."),
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Supprimer cette adresse ?")) return;
    setMessage(null);
    try {
      await orderAPI.deleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      setMessage({ text: "Adresse supprimée.", type: "success" });
    } catch (err) {
      setMessage({
        text: getApiErrorMessage(err, "Impossible de supprimer l'adresse."),
        type: "error",
      });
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
      ) : addresses.length === 0 && !showForm ? (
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
                  className="text-gray-600 hover:text-black underline"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(address.id)}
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

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="addr-street" className="block text-sm text-gray-600 mb-1">
              Rue
            </label>
            <input
              id="addr-street"
              type="text"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="addr-city" className="block text-sm text-gray-600 mb-1">
              Ville
            </label>
            <input
              id="addr-city"
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="addr-state" className="block text-sm text-gray-600 mb-1">
              État / Province
            </label>
            <input
              id="addr-state"
              type="text"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="addr-zip" className="block text-sm text-gray-600 mb-1">
              Code postal
            </label>
            <input
              id="addr-zip"
              type="text"
              value={form.zipCode}
              onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="addr-country" className="block text-sm text-gray-600 mb-1">
              Pays
            </label>
            <input
              id="addr-country"
              type="text"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="addr-phone" className="block text-sm text-gray-600 mb-1">
              Téléphone
            </label>
            <input
              id="addr-phone"
              type="tel"
              value={form.phoneNumber}
              onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
            />
          </div>
          <div className="sm:col-span-2 flex gap-2">
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              {isSaving ? "Enregistrement..." : "Enregistrer"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyAddress);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default ProfileAddresses;
