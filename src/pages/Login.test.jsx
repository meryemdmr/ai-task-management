import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import Login from "./Login";

describe("Login sayfası", () => {
  it("email ve şifre alanlarını gösteriyor", () => {
    render(
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <Login />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    );

    expect(screen.getByPlaceholderText("Email adresinizi giriniz")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Şifrenizi giriniz")).toBeInTheDocument();
  });

  it("Giriş Yap butonunu gösteriyor", () => {
    render(
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <Login />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    );

    expect(screen.getByText("Giriş Yap")).toBeInTheDocument();
  });
});