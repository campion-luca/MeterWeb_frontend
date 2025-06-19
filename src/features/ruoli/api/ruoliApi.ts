import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getRoles = async () => {
  const response = await axios.get(`${API_URL}/roles`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};
