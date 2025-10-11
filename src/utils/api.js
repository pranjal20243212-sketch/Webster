const BASE_URL = "http://localhost:5000/api";

export async function register(user) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.json();
}

export async function login(credentials) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (data.token) localStorage.setItem("token", data.token);
  return data;
}

export async function submitComplaint(form, file, location) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("You must be logged in");

  const formData = new FormData();
  for (let key in form) formData.append(key, form[key]);
  if (file) formData.append("image", file);
  if (location) {
    formData.append("lat", location.lat);
    formData.append("lng", location.lng);
  }

  const res = await fetch(`${BASE_URL}/complaints`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Submission failed");
  }
  return res.json();
}
