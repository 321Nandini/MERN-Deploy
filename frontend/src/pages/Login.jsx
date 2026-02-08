import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const API_BASE ="https://app.superx.blog/api";


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // ✅ FIREBASE LOGIN
      const res = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = res.user;

      // ✅ SYNC WITH MONGO
      const mongoRes = await fetch(`${API_BASE}/users/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          username: firebaseUser.displayName || firebaseUser.email.split("@")[0],
          avatar: firebaseUser.photoURL || "",
        }),
      });

      const mongoUser = await mongoRes.json();

      // ✅ STORE MONGO USER
      localStorage.setItem("mongoUser", JSON.stringify(mongoUser));

      // ❌ DO NOT NAVIGATE HERE
      // AuthContext will handle it automatically

    } catch (error) {
      console.log("Firebase error:", error.code);

      // ✅ USER DOES NOT EXIST → SIGNUP
      if (
        error.code === "auth/user-not-found" ||
        error.code === "auth/invalid-credential"
      ) {
        const goSignup = window.confirm(
          "User not found. Do you want to create an account?"
        );
        if (goSignup) navigate("/signup");
        return;
      }

      // ❌ WRONG PASSWORD
      if (error.code === "auth/wrong-password") {
        alert("Wrong password. Please try again.");
        return;
      }

      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
