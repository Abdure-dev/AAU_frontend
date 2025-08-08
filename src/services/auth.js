import api from "./api.js";

export async function loginUser(credentials) {
  try {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
}

export async function signupUser(data) {
  try {
    const response = await api.post("/auth/signup", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Signup failed" };
  }
}
