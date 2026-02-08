const API_BASE ="http://localhost:5000/api"||"https://app.superx.blog/api";

export const fetchUserProfile = async (uid) => {
  const res = await fetch(`${API_BASE}/users/${uid}`);
  if (!res.ok) throw new Error("Failed to load profile");
  return res.json();
};
