import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAcWxeXfYsTcd-99_hpKPxD0hyEqDXXvP8",
  authDomain: "superx-blog.firebaseapp.com",
  projectId: "superx-blog",
  storageBucket: "superx-blog.firebasestorage.app",
  messagingSenderId: "1001584081668",
  appId: "1:1001584081668:web:cb1d7d88c9622e7f492e51",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.useDeviceLanguage();