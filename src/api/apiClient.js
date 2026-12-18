const BASE_URL = "https://v2.api.noroff.dev";

export async function apiClient(endpoint, options = {}) {
  const apiKey =
    localStorage.getItem("apiKey") || import.meta.env.VITE_NOROFF_API_KEY;

  const accessToken = localStorage.getItem("accessToken");

  const headers = {
    "Content-Type": "application/json",
  };

  if (apiKey) {
    headers["X-Noroff-API-Key"] = apiKey;
  }

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to connect. Please try again.");
  }

  const text = await response.text();

  const result = text ? JSON.parse(text) : {};

  if (!response.ok) {
    console.error(result);
    throw new Error("An error occurred while processing your request.");
  }

  return result;
}
