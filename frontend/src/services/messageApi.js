const API_BASE ="http://localhost:5000/api"||"https://app.superx.blog/api";

export async function sendMessage({ chatId, text }) {
   const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
     },
    body: JSON.stringify({
      chatId,
      text,
    }),
  });

  if (!res.ok) {
    const err = await res.json;
    console.error("Backend error 👉", err);
    throw new Error("Failed to send message");
  }

  return res.json();
}
