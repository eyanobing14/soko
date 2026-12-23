import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/hooks";
import type { User } from "@/types";

vi.mock("@/hooks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/hooks")>();
  return { ...actual, useAuth: vi.fn() };
});

const mockedUseAuth = vi.mocked(useAuth);

const mockAuth = (isAuthenticated: boolean, roles: string[] = []) => {
  const user: User | null = isAuthenticated
    ? {
        id: "user-1",
        email: "admin@soko.local",
        firstName: "Admin",
        lastName: "Soko",
        roles,
      }
    : null;
  mockedUseAuth.mockReturnValue({
    user,
    isAuthenticated,
    isLoading: false,
    isAdmin: roles.includes("ADMIN"),
  } as unknown as ReturnType<typeof useAuth>);
};

const renderAt = (path: string, requiredRole?: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/auth/login" element={<div>Page connexion</div>} />
        <Route path="/" element={<div>Page accueil</div>} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole={requiredRole}>
              <div>Page admin</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );

describe("ProtectedRoute", () => {
  it("renvoie un visiteur vers la page de connexion", () => {
    mockAuth(false);
    renderAt("/admin", "ADMIN");
    expect(screen.getByText("Page connexion")).toBeInTheDocument();
    expect(screen.queryByText("Page admin")).not.toBeInTheDocument();
  });

  it("renvoie un utilisateur non-admin vers l'accueil", () => {
    mockAuth(true, ["USER"]);
    renderAt("/admin", "ADMIN");
    expect(screen.getByText("Page accueil")).toBeInTheDocument();
    expect(screen.queryByText("Page admin")).not.toBeInTheDocument();
  });

  it("affiche la page admin à un utilisateur avec le rôle ADMIN", () => {
    mockAuth(true, ["ADMIN", "USER"]);
    renderAt("/admin", "ADMIN");
    expect(screen.getByText("Page admin")).toBeInTheDocument();
  });

  it("affiche une route protégée simple à un utilisateur connecté", () => {
    mockAuth(true, ["USER"]);
    renderAt("/admin");
    expect(screen.getByText("Page admin")).toBeInTheDocument();
  });
});
