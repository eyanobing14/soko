import React, { useEffect, useState } from "react";
import {
  categoryAPI,
  type CategoryInput,
  type CategoryTypeInput,
} from "@/api/CategoryService";
import { getApiErrorMessage } from "@/utils/apiError";
import type { Category } from "@/types";

interface TypeRow {
  name: string;
  code: string;
  description: string;
}

interface CategoryForm {
  name: string;
  code: string;
  description: string;
  types: TypeRow[];
}

const emptyForm: CategoryForm = {
  name: "",
  code: "",
  description: "",
  types: [{ name: "", code: "", description: "" }],
};

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [isSaving, setIsSaving] = useState(false);

  const load = async () => {
    try {
      const data = await categoryAPI.getCategories();
      setCategories(data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de charger les catégories."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const startAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
    setMessage("");
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      code: category.code || "",
      description: category.description || "",
      types: [],
    });
    setShowForm(true);
    setError("");
    setMessage("");
  };

  const updateType = (index: number, field: keyof TypeRow, value: string) => {
    setForm((prev) => ({
      ...prev,
      types: prev.types.map((t, i) =>
        i === index ? { ...t, [field]: value } : t
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!form.name.trim() || !form.code.trim() || !form.description.trim()) {
      setError("Veuillez remplir le nom, le code et la description.");
      return;
    }
    let types: CategoryTypeInput[] | undefined;
    if (!editingId) {
      if (form.types.length === 0) {
        setError("Ajoutez au moins un type de catégorie.");
        return;
      }
      for (const type of form.types) {
        if (!type.name.trim() || !type.code.trim() || !type.description.trim()) {
          setError("Chaque type doit avoir un nom, un code et une description.");
          return;
        }
      }
      types = form.types.map((t) => ({
        name: t.name.trim(),
        code: t.code.trim(),
        description: t.description.trim(),
      }));
    }

    const payload: CategoryInput = {
      name: form.name.trim(),
      code: form.code.trim(),
      description: form.description.trim(),
      ...(types ? { categoryTypeList: types } : {}),
    };

    setIsSaving(true);
    try {
      if (editingId) {
        await categoryAPI.updateCategory(editingId, payload);
        setMessage("Catégorie mise à jour.");
      } else {
        await categoryAPI.createCategory(payload);
        setMessage("Catégorie créée.");
      }
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible d'enregistrer la catégorie."));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (category: Category) => {
    if (!window.confirm(`Supprimer la catégorie « ${category.name} » ?`)) return;
    setError("");
    setMessage("");
    try {
      await categoryAPI.deleteCategory(category.id);
      setCategories((prev) => prev.filter((c) => c.id !== category.id));
      setMessage("Catégorie supprimée.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de supprimer la catégorie."));
    }
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-900">Catégories</h2>
        {!showForm && (
          <button
            type="button"
            onClick={startAdd}
            className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Ajouter une catégorie
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4">
          {error}
        </p>
      )}
      {message && (
        <p role="status" aria-live="polite" className="p-3 rounded-lg bg-green-100 text-green-700 text-sm mb-4">
          {message}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-gray-200 rounded-2xl p-6 mb-6 space-y-4"
        >
          <h3 className="text-lg font-medium text-gray-900">
            {editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cat-name" className="block text-sm text-gray-500 mb-1">
                Nom
              </label>
              <input
                id="cat-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label htmlFor="cat-code" className="block text-sm text-gray-500 mb-1">
                Code
              </label>
              <input
                id="cat-code"
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cat-description" className="block text-sm text-gray-500 mb-1">
                Description
              </label>
              <input
                id="cat-description"
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {!editingId && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Types de catégorie</span>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      types: [...form.types, { name: "", code: "", description: "" }],
                    })
                  }
                  className="text-sm text-gray-600 underline hover:text-black"
                >
                  + Ajouter un type
                </button>
              </div>
              <div className="space-y-2">
                {form.types.map((type, index) => (
                  <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-start">
                    <input
                      type="text"
                      placeholder="Nom du type"
                      aria-label={`Nom du type ${index + 1}`}
                      value={type.name}
                      onChange={(e) => updateType(index, "name", e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black"
                    />
                    <input
                      type="text"
                      placeholder="Code"
                      aria-label={`Code du type ${index + 1}`}
                      value={type.code}
                      onChange={(e) => updateType(index, "code", e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Description"
                        aria-label={`Description du type ${index + 1}`}
                        value={type.description}
                        onChange={(e) => updateType(index, "description", e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black"
                      />
                      {form.types.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              types: form.types.filter((_, i) => i !== index),
                            })
                          }
                          aria-label="Retirer ce type"
                          className="text-red-600 hover:text-red-700 px-2"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Les types ne sont pas modifiables après création.
              </p>
            </div>
          )}

          <div className="flex gap-2">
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
                setForm(emptyForm);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">Chargement...</p>
      ) : categories.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-600">
            Aucune catégorie. Créez une catégorie pour classer vos produits.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="border border-gray-200 rounded-2xl p-4 flex justify-between items-start gap-4"
            >
              <div className="text-sm">
                <p className="font-medium text-gray-900">
                  {category.name}{" "}
                  <span className="text-gray-500 font-normal">
                    ({category.code})
                  </span>
                </p>
                <p className="text-gray-500">{category.description}</p>
                {category.categoryTypes?.length > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    Types : {category.categoryTypes.map((t) => t.name).join(", ")}
                  </p>
                )}
              </div>
              <div className="flex gap-3 text-sm shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(category)}
                  className="text-gray-600 hover:text-black underline"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(category)}
                  className="text-red-600 hover:text-red-700 underline"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminCategoriesPage;
