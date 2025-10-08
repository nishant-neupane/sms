const API_BASE = "http://localhost:5050/api";
import Cookies from "js-cookie";

export async function login({ email, password, userType }) {
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        role: userType,
      }),
      credentials: "include",
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Login failed");

    return data;
  } catch (error) {
    throw error;
  }
}

export async function register({ full_name, email, password, role }) {
  try {
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: full_name,
        email,
        password,
        role: role,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      const errorMessage =
        data.message || data.error || data.detail || "Login failed";
      throw new Error(errorMessage);
    }
    return data;
  } catch (error) {
    throw error;
  }
}
