import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../services/firebase";

const Signup = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async e => {
    e.preventDefault();
    const API_BASE ="https://app.superx.blog/api";


    try {
      // 1️⃣ Firebase signup
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // 2️⃣ Set display name
      await updateProfile(res.user, {
        displayName: username,
      });

      // 3️⃣ Sync to MongoDB
      await fetch(`${API_BASE}/users/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: res.user.uid,
          email: res.user.email,
          username,
        }),
      });

      onSuccess(); // go to login / app
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Sign Up</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />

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

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Create Account</button>
    </form>
  );
};

export default Signup;
