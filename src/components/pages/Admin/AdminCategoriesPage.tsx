import React, { useEffect, useState } from "react";
import {
  categoryAPI,
  type CategoryInput,
  type CategoryTypeInput,
} from "@/api/CategoryService";
import { getApiErrorMessage } from "@/utils/apiError";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Steps from "@/components/ui/Steps";
import { IconClose, IconPlus } from "@/components/ui/Icons";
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

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900  focus:border-black focus:ring-1 focus:ring-black";

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Category | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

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

  const steps = editingId
    ? ["Informations", "Confirmation"]
    : ["Informations", "Types", "Confirmation"];

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setStep(0);
    setForm(emptyForm);
    setFormError("");
  };

  const startAdd = () => {
    setEditingId(null);
    setStep(0);
    setForm(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setStep(0);
    setForm({
      name: category.name,
      code: category.code || "",
      description: category.description || "",
      types: [],
    });
    setFormError("");
    setShowForm(true);
  };

  const updateType = (index: number, field: keyof TypeRow, value: string) => {
    setForm((prev) => ({
      ...prev,
      types: prev.types.map((t, i) =>
        i === index ? { ...t, [field]: value } : t
      ),
    }));
  };

  const validateInfo = (): string => {
    if (!form.name.trim() || !form.code.trim() || !form.description.trim()) {
      return "Veuillez remplir le nom, le code et la description.";
    }
    return "";
  };

  const validateTypes = (): string => {
    if (form.types.length === 0) {
      return "Ajoutez au moins un type de catégorie.";
    }
    for (const type of form.types) {
      if (!type.name.trim() || !type.code.trim() || !type.description.trim()) {
        return "Chaque type doit avoir un nom, un code et une description.";
      }
    }
    return "";
  };

  const goNext = () => {
    setFormError("");
    if (step === 0) {
      const infoError = validateInfo();
      if (infoError) {
        setFormError(infoError);
        return;
      }
    }
    if (!editingId && step === 1) {
      const typeError = validateTypes();
      if (typeError) {
        setFormError(typeError);
        return;
      }
    }
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const handleSubmit = async () => {
    setFormError("");
    const infoError = validateInfo();
    if (infoError) {
      setFormError(infoError);
      return;
    }
    let types: CategoryTypeInput[] | undefined;
    if (!editingId) {
      const typeError = validateTypes();
      if (typeError) {
        setFormError(typeError);
        return;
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
      closeForm();
      await load();
    } catch (err) {
      setFormError(
        getApiErrorMessage(err, "Impossible d'enregistrer la catégorie.")
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!pendingDelete) return;
    const category = pendingDelete;
    setError("");
    setMessage("");
    setIsDeleting(true);
    try {
      await categoryAPI.deleteCategory(category.id);
      setCategories((prev) => prev.filter((c) => c.id !== category.id));
      setMessage("Catégorie supprimée.");
      setPendingDelete(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de supprimer la catégorie."));
    } finally {
      setIsDeleting(false);
    }
  };

  const isLastStep = step === steps.length - 1;

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-900">Catégories</h2>
        <button
          type="button"
          onClick={startAdd}
          className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          Ajouter une catégorie
        </button>
      </div>

      {error && (
        <p role="alert" className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4">
          {error}
        </p>
      )}
      {message && (
        <p
          role="status"
          aria-live="polite"
          className="p-3 rounded-lg bg-green-100 text-green-700 text-sm mb-4"
        >
          {message}
        </p>
      )}

      <Modal
        open={showForm}
        onClose={closeForm}
        title={editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}
        description="Suivez les étapes pour enregistrer la catégorie."
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={closeForm}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              Annuler
            </button>
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFormError("");
                  setStep((current) => Math.max(current - 1, 0));
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                Précédent
              </button>
            )}
            {!isLastStep ? (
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
                {isSaving
                  ? "Enregistrement..."
                  : editingId
                  ? "Enregistrer les modifications"
                  : "Créer la catégorie"}
              </button>
            )}
          </>
        }
      >
        <Steps steps={steps} current={step} />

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
            <div>
              <label htmlFor="cat-name" className="block text-sm text-gray-700 mb-1">
                Nom
              </label>
              <input
                id="cat-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cat-code" className="block text-sm text-gray-700 mb-1">
                Code
              </label>
              <input
                id="cat-code"
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="cat-description"
                className="block text-sm text-gray-700 mb-1"
              >
                Description
              </label>
              <input
                id="cat-description"
                type="text"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        )}

        {step === 1 && !editingId && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-600">
                Ajoutez au moins un type de catégorie.
              </p>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    types: [...form.types, { name: "", code: "", description: "" }],
                  })
                }
                className="inline-flex items-center gap-1 text-sm text-gray-700 underline hover:text-black"
              >
                <IconPlus className="w-4 h-4" />
                Ajouter un type
              </button>
            </div>
            <div className="space-y-3">
              {form.types.map((type, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-start border border-gray-200 rounded-xl p-3"
                >
                  <input
                    type="text"
                    placeholder="Nom du type"
                    aria-label={`Nom du type ${index + 1}`}
                    value={type.name}
                    onChange={(e) => updateType(index, "name", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Code"
                    aria-label={`Code du type ${index + 1}`}
                    value={type.code}
                    onChange={(e) => updateType(index, "code", e.target.value)}
                    className={inputClass}
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Description"
                      aria-label={`Description du type ${index + 1}`}
                      value={type.description}
                      onChange={(e) =>
                        updateType(index, "description", e.target.value)
                      }
                      className={inputClass}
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
                        aria-label={`Retirer le type ${index + 1}`}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <IconClose className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Les types ne sont pas modifiables après création.
            </p>
          </div>
        )}

        {isLastStep && (
          <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 text-sm">
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Nom</span>
              <span className="text-gray-900 font-medium text-right">
                {form.name || "-"}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Code</span>
              <span className="text-gray-900 text-right">{form.code || "-"}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Description</span>
              <span className="text-gray-900 text-right">
                {form.description || "-"}
              </span>
            </div>
            {!editingId && (
              <div className="px-4 py-3">
                <p className="text-gray-600 mb-2">Types</p>
                <ul className="space-y-1">
                  {form.types.map((type, index) => (
                    <li key={index} className="text-gray-900">
                      {type.name} ({type.code}) — {type.description}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Modal>

      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">
          Chargement...
        </p>
      ) : categories.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-600">
            Aucune catégorie. Créez une catégorie pour classer vos produits.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {categories.map((category) => (
            <li
              key={category.id}
              className="border border-gray-200 rounded-2xl p-4 flex flex-wrap justify-between items-start gap-4"
            >
              <div className="text-sm">
                <p className="font-medium text-gray-900">
                  {category.name}{" "}
                  <span className="text-gray-500 font-normal">
                    ({category.code})
                  </span>
                </p>
                <p className="text-gray-600">{category.description}</p>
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
                  className="text-gray-700 hover:text-black underline"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => setPendingDelete(category)}
                  className="text-red-600 hover:text-red-700 underline"
                >
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Supprimer cette catégorie ?"
        message={
          pendingDelete
            ? `La catégorie « ${pendingDelete.name} » sera supprimée définitivement.`
            : ""
        }
        busy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}

export default AdminCategoriesPage;
