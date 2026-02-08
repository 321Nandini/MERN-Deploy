import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";
const API_URL ="http://localhost:5000/api"||"https://app.superx.blog/api";

// Helper function to sync with backend
// Helper function to sync with backend
const syncWithBackend = async (user) => {
  try {
    const idToken = await user.getIdToken();

    const response = await fetch(`${API_URL}/auth/firebase`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Backend sync failed: ${text}`);
    }

    const data = await response.json();

    // Store JWT token
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    return data;
  } catch (error) {
    console.error("Backend sync error:", error);
    throw error;
  }
};


// 🔐 EMAIL SIGNUP
export const signupWithEmail = async (email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(res.user);
    await signOut(auth);
    return res.user;
  } catch (error) {
    console.error("Email signup error:", error);
    throw error;
  }
};

// 🔐 EMAIL LOGIN
export const loginWithEmail = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    await res.user.reload();

    if (!res.user.emailVerified) {
      await signOut(auth);
      throw new Error("Email not verified");
    }

    // Sync with backend
    const backendData = await syncWithBackend(res.user);
    
    return {
      user: res.user,
      backendData,
    };
  } catch (error) {
    console.error("Email login error:", error);
    throw error;
  }
};

// 🔁 FORGOT PASSWORD
export const resetPassword = (email) => {
  return sendPasswordResetEmail(auth, email);
};

// 🔵 GOOGLE LOGIN / SIGNUP
export const loginWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    
    // Sync with backend
    const backendData = await syncWithBackend(res.user);
    
    return {
      user: res.user,
      backendData,
    };
  } catch (error) {
    console.error("Google login error:", error);
    throw error;
  }
};

// 🚪 LOGOUT
export const logout = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};

// 👤 GET CURRENT USER
export const getCurrentUser = async () => {
  try {
    const token = localStorage.getItem("token");
    
    if (!token) {
      throw new Error("No token found");
    }

    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to get user: ${response.statusText}`);
    }

    const data = await response.json();
    return data.user;
  } catch (error) {
    console.error("Get current user error:", error);
    throw error;
  }
};

// ✏️ UPDATE PROFILE
export const updateProfile = async (profileData) => {
  try {
    const token = localStorage.getItem("token");
    
    if (!token) {
      throw new Error("No token found");
    }

    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      throw new Error(`Failed to update profile: ${response.statusText}`);
    }

    const data = await response.json();
    localStorage.setItem("user", JSON.stringify(data.user));
    
    return data.user;
  } catch (error) {
    console.error("Update profile error:", error);
    throw error;
  }
};
