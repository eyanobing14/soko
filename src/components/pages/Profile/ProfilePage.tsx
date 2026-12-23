import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks";
import Footer from "@/components/Footer/Footer";
import Spinner from "@/components/Spinner/Spinner";
import ProfileAddresses from "./ProfileAddresses";
import { getApiErrorMessage } from "@/utils/apiError";
import { IconLogout, IconPackage } from "@/components/ui/Icons";

function ProfilePage() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | "" }>({ text: "", type: "" });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth/login");
      return;
    }
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || user.phone || "",
      });
    }
  }, [user, isAuthenticated, navigate]);

  const handleSave = async () => {
    setIsLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const updated = await updateProfile(formData);
      setFormData({
        firstName: updated.firstName || "",
        lastName: updated.lastName || "",
        email: updated.email || "",
        phoneNumber: updated.phoneNumber || updated.phone || "",
      });
      setIsEditing(false);
      setMessage({ text: "Profil mis à jour.", type: "success" });
    } catch (err) {
      setMessage({
        text: getApiErrorMessage(err, "Erreur lors de la mise à jour."),
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-gray-600" role="status">
        Chargement du profil...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-8">Mon profil</h1>

          {message.text && (
            <p
              role={message.type === "success" ? "status" : "alert"}
              aria-live={message.type === "success" ? "polite" : "assertive"}
              className={`p-4 rounded-xl mb-6 text-sm ${
                message.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.text}
            </p>
          )}

          <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
              <h2 className="text-xl font-medium text-gray-800">
                Informations personnelles
              </h2>
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-sm text-gray-500 hover:text-black underline"
                >
                  Modifier
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="text-sm text-gray-600 hover:text-black"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={isLoading}
                    className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
                  >
                    {isLoading ? "Enregistrement..." : "Enregistrer"}
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                {isEditing ? (
                  <>
                    <label
                      htmlFor="profile-firstName"
                      className="block text-sm text-gray-600 mb-1"
                    >
                      Prénom
                    </label>
                    <input
                      id="profile-firstName"
                      type="text"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-1">Prénom</p>
                    <p className="text-gray-900">{formData.firstName || "-"}</p>
                  </>
                )}
              </div>

              <div>
                {isEditing ? (
                  <>
                    <label
                      htmlFor="profile-lastName"
                      className="block text-sm text-gray-600 mb-1"
                    >
                      Nom
                    </label>
                    <input
                      id="profile-lastName"
                      type="text"
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-1">Nom</p>
                    <p className="text-gray-900">{formData.lastName || "-"}</p>
                  </>
                )}
              </div>

              <div>
                {isEditing ? (
                  <>
                    <label
                      htmlFor="profile-email"
                      className="block text-sm text-gray-600 mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-1">Email</p>
                    <p className="text-gray-900 break-all">{formData.email}</p>
                  </>
                )}
              </div>

              <div>
                {isEditing ? (
                  <>
                    <label
                      htmlFor="profile-phone"
                      className="block text-sm text-gray-600 mb-1"
                    >
                      Téléphone
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, phoneNumber: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-1">Téléphone</p>
                    <p className="text-gray-900">{formData.phoneNumber || "-"}</p>
                  </>
                )}
              </div>
            </div>
          </section>

          <ProfileAddresses />

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate("/profile/orders")}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-3xl text-gray-700 hover:border-black transition-colors"
            >
              <IconPackage className="w-5 h-5" />
              Mes commandes
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-red-300 rounded-3xl text-red-700 hover:border-red-500 transition-colors"
            >
              <IconLogout className="w-5 h-5" />
              Déconnexion
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProfilePage;
