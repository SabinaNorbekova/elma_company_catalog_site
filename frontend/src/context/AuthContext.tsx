import { createContext, useContext, useState, type ReactNode } from "react";

// ⚠️ VAQTINCHALIK YECHIM: Backendda hali /auth/login endpoint yo'q
// (auth moduli keyinroq qo'shiladi). Shu bilan birga backend Product/Category
// endpoint'lari hozircha tokensiz ham ishlaydi (himoyalanmagan), shuning uchun
// bu faqat admin panelga kirishni cheklovchi oddiy frontend tekshiruvi —
// haqiqiy autentifikatsiya emas. Backendga auth qo'shilgach, buni
// authApi.login() chaqiruviga almashtirish kerak bo'ladi.
const ADMIN_EMAIL = "admin@elma.uz";
const ADMIN_PASSWORD = "elma2026";

interface AuthContextType {
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("adminLoggedIn") === "true"
  );

  const login = async (email: string, password: string) => {
    // Kichik kechikish - haqiqiy so'rovga o'xshab turishi uchun (ixtiyoriy)
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem("adminLoggedIn", "true");
      setIsLoggedIn(true);
    } else {
      throw new Error("Email yoki parol noto'g'ri");
    }
  };

  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth AuthProvider ichida ishlatilishi kerak");
  return ctx;
}