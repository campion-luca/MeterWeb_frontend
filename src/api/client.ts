import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


// 🔁 Interceptor per aggiungere x-tenant-id
client.interceptors.request.use((config) => {
  const tenantId = localStorage.getItem("tenant_id");
  if (tenantId) {
    config.headers['x-tenant-id'] = tenantId;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default client;
