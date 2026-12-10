import axios from "axios";

// Backend URL. Override with VITE_API_URL in a .env file if it runs elsewhere.
export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const sendRequest = async (payload) => {
  const res = await axios.post(`${API_BASE}/api/gateway/send`, payload);
  return res.data;
};

export const saveRequest = async (payload) => {
  const res = await axios.post(`${API_BASE}/api/collections/save`, payload);
  return res.data;
};

export const loadCollections = async () => {
  const res = await axios.get(`${API_BASE}/api/collections`);
  return res.data;
};
