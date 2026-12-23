import React, { useEffect, useMemo, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
  type ProductInput,
} from "@/api/ProductService";
import { categoryAPI } from "@/api/CategoryService";
import { getApiErrorMessage } from "@/utils/apiError";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Steps from "@/components/ui/Steps";
import { IconClose, IconPlus } from "@/components/ui/Icons";
import type { Category, Product } from "@/types";

interface VariantRow {
  color: string;
  size: string;
  stockQuantity: string;
  price: string;
}

interface ProductForm {
  name: string;
  description: string;
  price: string;
  brand: string;
  isNewArrival: boolean;
  categoryId: string;
  categoryTypeId: string;
  variants: VariantRow[];
}

const emptyVariant: VariantRow = {
  color: "",
  size: "",
  stockQuantity: "0",
  price: "",
};

const emptyForm: ProductForm = {
  name: "",
  description: "",
  price: "",
  brand: "",
  isNewArrival: false,
  categoryId: "",
  categoryTypeId: "",
  variants: [{ ...emptyVariant }],
};

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900  focus:border-black focus:ring-1 focus:ring-black";

function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = async () => {
    try {
      const [productsData, categoriesData] = await Promise.all([
        getAllProducts(),
        categoryAPI.getCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de charger les produits."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === form.categoryId),
    [categories, form.categoryId]
  );
  const categoryTypes = selectedCategory?.categoryTypes ?? [];
  const steps = editingId
    ? ["Informations", "Confirmation"]
    : ["Informations", "Variantes", "Confirmation"];

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setStep(0);
    setForm(emptyForm);
    setFormError("");
  };

  const startAdd = () => {
    const firstCategory = categories[0];
    setEditingId(null);
    setStep(0);
    setForm({
      ...emptyForm,
      categoryId: firstCategory?.id ?? "",
      categoryTypeId: firstCategory?.categoryTypes?.[0]?.id ?? "",
      variants: [{ ...emptyVariant }],
    });
    setFormError("");
    setShowForm(true);
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setStep(0);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: String(product.price ?? ""),
      brand: product.brand || "",
      isNewArrival: Boolean(product.isNewArrival),
      categoryId: product.category?.id || "",
      categoryTypeId: product.categoryType?.id || "",
      variants: [],
    });
    setFormError("");
    setShowForm(true);
  };

  const updateVariant = (
    index: number,
    field: keyof VariantRow,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === index ? { ...v, [field]: value } : v
      ),
    }));
  };

  const validateInfo = (): string => {
    const price = Number(form.price);
    if (
      !form.name.trim() ||
      !form.brand.trim() ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return "Veuillez saisir un nom, une marque et un prix valide (supérieur à 0).";
    }
    if (!form.categoryId || !form.categoryTypeId) {
      return "Veuillez choisir une catégorie et un type.";
    }
    return "";
  };

  const buildVariants = () =>
    form.variants
      .filter((v) => v.color.trim() || v.size.trim() || v.price.trim())
      .map((v) => ({
        color: v.color.trim(),
        size: v.size.trim(),
        stockQuantity: Number(v.stockQuantity) || 0,
        price: Number(v.price) || Number(form.price),
      }));

  const validateVariants = (): string => {
    const variants = buildVariants();
    if (variants.length === 0 || variants.some((v) => !v.color)) {
      return "Ajoutez au moins une variante avec une couleur.";
    }
    if (variants.some((v) => v.stockQuantity < 0)) {
      return "Le stock ne peut pas être négatif.";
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
      const variantError = validateVariants();
      if (variantError) {
        setFormError(variantError);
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
    const price = Number(form.price);
    const payload: ProductInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      price,
      brand: form.brand.trim(),
      isNewArrival: form.isNewArrival,
      categoryId: form.categoryId,
      categoryTypeId: form.categoryTypeId,
    };

    if (!editingId) {
      const variantError = validateVariants();
      if (variantError) {
        setFormError(variantError);
        return;
      }
      payload.variants = buildVariants();
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage("Produit mis à jour. Les variantes ne changent pas ici.");
      } else {
        await createProduct(payload);
        setMessage("Produit créé.");
      }
      closeForm();
      await load();
    } catch (err) {
      setFormError(
        getApiErrorMessage(err, "Impossible d'enregistrer le produit.")
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!pendingDelete) return;
    const product = pendingDelete;
    setError("");
    setMessage("");
    setIsDeleting(true);
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      setMessage("Produit supprimé.");
      setPendingDelete(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de supprimer le produit."));
    } finally {
      setIsDeleting(false);
    }
  };

  const totalStock = (product: Product) =>
    (product.productVariants ?? []).reduce((sum, v) => sum + (v.stock ?? 0), 0);

  const isLastStep = step === steps.length - 1;

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium text-gray-900">Produits</h2>
        <button
          type="button"
          onClick={startAdd}
          disabled={categories.length === 0}
          className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
        >
          Ajouter un produit
        </button>
      </div>

      {categories.length === 0 && !isLoading && (
        <p className="text-sm text-gray-600 mb-4">
          Créez d'abord une catégorie avant d'ajouter un produit.
        </p>
      )}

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
        title={editingId ? "Modifier le produit" : "Nouveau produit"}
        description="Renseignez les informations du produit étape par étape."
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
                  : "Créer le produit"}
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
            <div className="sm:col-span-2">
              <label htmlFor="prod-name" className="block text-sm text-gray-700 mb-1">
                Nom
              </label>
              <input
                id="prod-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="prod-brand" className="block text-sm text-gray-700 mb-1">
                Marque
              </label>
              <input
                id="prod-brand"
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="prod-price" className="block text-sm text-gray-700 mb-1">
                Prix ($)
              </label>
              <input
                id="prod-price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="prod-category"
                className="block text-sm text-gray-700 mb-1"
              >
                Catégorie
              </label>
              <select
                id="prod-category"
                value={form.categoryId}
                onChange={(e) => {
                  const cat = categories.find((c) => c.id === e.target.value);
                  setForm({
                    ...form,
                    categoryId: e.target.value,
                    categoryTypeId: cat?.categoryTypes?.[0]?.id ?? "",
                  });
                }}
                className={inputClass}
              >
                <option value="">Choisir...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="prod-type" className="block text-sm text-gray-700 mb-1">
                Type
              </label>
              <select
                id="prod-type"
                value={form.categoryTypeId}
                onChange={(e) =>
                  setForm({ ...form, categoryTypeId: e.target.value })
                }
                className={inputClass}
              >
                <option value="">Choisir...</option>
                {categoryTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="prod-description"
                className="block text-sm text-gray-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="prod-description"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2 flex items-center gap-2">
              <input
                id="prod-new"
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) =>
                  setForm({ ...form, isNewArrival: e.target.checked })
                }
                className="accent-black h-4 w-4"
              />
              <label htmlFor="prod-new" className="text-sm text-gray-700">
                Nouveauté
              </label>
            </div>
          </div>
        )}

        {step === 1 && !editingId && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-600">
                Ajoutez au moins une variante avec une couleur.
              </p>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    variants: [...form.variants, { ...emptyVariant }],
                  })
                }
                className="inline-flex items-center gap-1 text-sm text-gray-700 underline hover:text-black"
              >
                <IconPlus className="w-4 h-4" />
                Ajouter une variante
              </button>
            </div>
            <div className="space-y-3">
              {form.variants.map((variant, index) => (
                <div
                  key={index}
                  className="grid grid-cols-2 sm:grid-cols-5 gap-2 items-center border border-gray-200 rounded-xl p-3"
                >
                  <input
                    type="text"
                    placeholder="Couleur"
                    aria-label={`Couleur variante ${index + 1}`}
                    value={variant.color}
                    onChange={(e) => updateVariant(index, "color", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Taille"
                    aria-label={`Taille variante ${index + 1}`}
                    value={variant.size}
                    onChange={(e) => updateVariant(index, "size", e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="Stock"
                    aria-label={`Stock variante ${index + 1}`}
                    value={variant.stockQuantity}
                    onChange={(e) =>
                      updateVariant(index, "stockQuantity", e.target.value)
                    }
                    className={inputClass}
                  />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Prix"
                    aria-label={`Prix variante ${index + 1}`}
                    value={variant.price}
                    onChange={(e) => updateVariant(index, "price", e.target.value)}
                    className={inputClass}
                  />
                  {form.variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          variants: form.variants.filter((_, i) => i !== index),
                        })
                      }
                      aria-label={`Retirer la variante ${index + 1}`}
                      className="text-red-600 hover:text-red-700 justify-self-start p-1"
                    >
                      <IconClose className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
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
              <span className="text-gray-600">Marque</span>
              <span className="text-gray-900 text-right">{form.brand || "-"}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Prix</span>
              <span className="text-gray-900 text-right">
                {form.price ? `$${Number(form.price).toFixed(2)}` : "-"}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Catégorie</span>
              <span className="text-gray-900 text-right">
                {selectedCategory?.name || "-"}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Type</span>
              <span className="text-gray-900 text-right">
                {categoryTypes.find((t) => t.id === form.categoryTypeId)?.name ||
                  "-"}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Nouveauté</span>
              <span className="text-gray-900 text-right">
                {form.isNewArrival ? "Oui" : "Non"}
              </span>
            </div>
            {!editingId && (
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-gray-600">Variantes</span>
                <span className="text-gray-900 text-right">
                  {buildVariants().length}
                </span>
              </div>
            )}
            {editingId && (
              <p className="px-4 py-3 text-xs text-gray-500">
                Les variantes et le stock ne se modifient pas depuis ce
                formulaire.
              </p>
            )}
          </div>
        )}
      </Modal>

      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">
          Chargement...
        </p>
      ) : products.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-600">
            Aucun produit pour le moment. Ajoutez un produit pour commencer.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-2xl">
          <table className="min-w-full text-sm">
            <caption className="sr-only">Liste des produits</caption>
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Produit</th>
                <th className="px-4 py-3 font-medium">Catégorie</th>
                <th className="px-4 py-3 font-medium">Prix</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="px-4 py-3 text-gray-900">
                    {product.name}
                    {product.isNewArrival && (
                      <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                        Nouveau
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {product.category?.name || "-"}
                  </td>
                  <td className="px-4 py-3 text-gray-700">${product.price}</td>
                  <td className="px-4 py-3 text-gray-700">
                    {totalStock(product)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => startEdit(product)}
                        className="text-gray-700 hover:text-black underline"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(product)}
                        className="text-red-600 hover:text-red-700 underline"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Supprimer ce produit ?"
        message={
          pendingDelete
            ? `Le produit « ${pendingDelete.name} » sera supprimé définitivement.`
            : ""
        }
        busy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}

export default AdminProductsPage;
