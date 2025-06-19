

//con token

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getOperators = async () => {
  const headers = getAuthHeaders();
  const response = await axios.get(`${API_URL}/operators`, {
    headers,
  });
  return response.data;
};

export const getOperatorById = async (user_id: string) => {
  const response = await axios.get(`${API_URL}/operators/${user_id}`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const createOperator = async (data: any) => {
  await axios.post(`${API_URL}/operators`, data, {
    headers: getAuthHeaders(),
  });
};

export const updateOperator = async (user_id: string, data: any) => {
  await axios.put(`${API_URL}/operators/${user_id}`, data, {
    headers: getAuthHeaders(),
  });
};

export const deleteOperator = async (user_id: string) => {
  await axios.delete(`${API_URL}/operators/${user_id}`, {
    headers: getAuthHeaders(),
  });
};

export const getRoles = async () => {
  const response = await axios.get(`${API_URL}/roles`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};
