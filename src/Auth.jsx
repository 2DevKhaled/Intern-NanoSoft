// services/authApi.js

const BASE_URL = "https://account.now-ye.com";

export async function login(data) {
  const res = await fetch(`${BASE_URL}/api/v1/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) throw result;

  return result;
}