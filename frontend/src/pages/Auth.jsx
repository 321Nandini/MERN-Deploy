import { useState } from "react";
import {
  loginWithEmail,
  signupWithEmail,
  loginWithGoogle,
  resetPassword,
} from "../services/authService";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();

  // mode: login | signup | forgot
  const [mode, setMode] = useState("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔐 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      navigate("/feed"); // redirect after login
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // 📝 SIGNUP
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signupWithEmail(email, password);
      setSuccess("Account created. Check your email to verify.");
      setMode("login");
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  // 🔁 FORGOT PASSWORD
  const handleForgot = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await resetPassword(email);
      setSuccess("Password reset email sent.");
    } catch (err) {
      setError(err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  // 🔵 GOOGLE LOGIN
  const handleGoogle = async () => {
    setError("");
    setLoading(true);

    try {
      await loginWithGoogle();
      navigate("/feed");
    } catch (err) {
      setError("Google sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto" }}>
      <h2 style={{ textAlign: "center" }}>
        {mode === "login" && "Log In"}
        {mode === "signup" && "Sign Up"}
        {mode === "forgot" && "Reset Password"}
      </h2>

      <form
        onSubmit={
          mode === "login"
            ? handleLogin
            : mode === "signup"
            ? handleSignup
            : handleForgot
        }
      >
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        {mode !== "forgot" && (
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", marginBottom: 10 }}
          />
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <button disabled={loading} style={{ width: "100%" }}>
          {loading ? "Please wait..." : "Submit"}
        </button>
      </form>

      {mode !== "forgot" && (
        <>
          <hr style={{ margin: "20px 0" }} />
          <button onClick={handleGoogle} style={{ width: "100%" }}>
            Continue with Google
          </button>
        </>
      )}

      <div style={{ marginTop: 20, textAlign: "center" }}>
        {mode === "login" && (
          <>
            <p>
              No account?{" "}
              <button onClick={() => setMode("signup")}>Sign up</button>
            </p>
            <p>
              <button onClick={() => setMode("forgot")}>
                Forgot password?
              </button>
            </p>
          </>
        )}

        {mode === "signup" && (
          <p>
            Already have an account?{" "}
            <button onClick={() => setMode("login")}>Log in</button>
          </p>
        )}

        {mode === "forgot" && (
          <p>
            <button onClick={() => setMode("login")}>
              Back to login
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

export default Auth;
