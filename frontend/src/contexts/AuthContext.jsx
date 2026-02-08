import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";

const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);          // Backend user
  const [firebaseUser, setFirebaseUser] = useState(null); // Firebase user
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      // ✅ Single source of backend URL
const API_BASE = "https://app.superx.blog/api";

      try {
        setFirebaseUser(fbUser);

        if (fbUser) {
          const storedUser = localStorage.getItem("user");
          const storedToken = localStorage.getItem("token");

          // ✅ Use cached login if exists
          if (storedUser && storedToken) {
            setUser({
  ...JSON.parse(storedUser),
  _id: JSON.parse(storedUser).id,
});
          } else {
            // 🔄 Sync Firebase → Backend
            const idToken = await fbUser.getIdToken();

            const res = await fetch(`${API_BASE}/auth/firebase`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                
              },
              body: JSON.stringify({ idToken }),
            });

            if (!res.ok) {
  const text = await res.text();
  throw new Error(`Backend auth sync failed: ${text}`);
}

            const data = await res.json();

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            setUser({
  ...data.user,
  _id: data.user.id, // 🔥 FIX
});
          }
        } else {
          // 🚪 Logout cleanup
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      } catch (err) {
        console.error("Auth error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        loading,
        setUser,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
