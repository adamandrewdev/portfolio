const BASE_URL = "http://localhost:5000";

const HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

const getRequest = async (path, { method = "GET", payload } = {}) => {
  const options = { method, headers: HEADERS };
  if (payload !== undefined) options.body = JSON.stringify(payload);
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};

const postRequest = async (path, { method = "POST", payload } = {}) => {
  const options = { method, headers: HEADERS };
  if (payload !== undefined) options.body = JSON.stringify(payload);
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};

const api = {
  fetchRandomNumber: () => getRequest("/api/random_number"),
  processQuery: (payload) =>
    postRequest("/api/query", { method: "POST", payload }),
};

export default api;
