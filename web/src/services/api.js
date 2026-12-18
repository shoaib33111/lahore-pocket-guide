const API_BASE_URL = "http://localhost:5000/api";

const request = async (url, options = {}) => {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const registerUser = (data) =>
  request(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const loginUser = (data) =>
  request(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const getPlaces = (search) => {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return request(`${API_BASE_URL}/places${query}`);
};

export const getPlaceById = (id) =>
  request(`${API_BASE_URL}/places/${id}`);

export const createPlace = (data, token) =>
  request(`${API_BASE_URL}/places`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

export const updatePlace = (id, data, token) =>
  request(`${API_BASE_URL}/places/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

export const deletePlace = (id, token) =>
  request(`${API_BASE_URL}/places/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
