import { apiClient } from "./apiClient.js";

const REGISTER_ENDPOINT = "/auth/register";
const LOGIN_ENDPOINT = "/auth/login";

export async function registerUser(name, email, password) {
  const response = await apiClient(REGISTER_ENDPOINT, {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  return response;
}

export async function loginUser(email, password) {
  const response = await apiClient(LOGIN_ENDPOINT, {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const { accessToken, ...profile } = response.data;

  if (accessToken) {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("profile", JSON.stringify(profile));

    return profile;
  } else {
    throw new Error("Login failed. Please try again.");
  }
}

export function logoutUser() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("profile");
}
