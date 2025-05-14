import axios from 'axios';

export const getOperators = async () => {
  const response = await axios.get(`${import.meta.env.VITE_API_URL}/operators`);
  return response.data;
};

export const getOperatorById = async (id: string) => {
  const response = await axios.get(`${import.meta.env.VITE_API_URL}/operators/${id}`);
  return response.data;
};

export const createOperator = async (data: any) => {
  await axios.post(`${import.meta.env.VITE_API_URL}/operators`, data);
};

export const updateOperator = async (id: string, data: any) => {
  await axios.put(`${import.meta.env.VITE_API_URL}/operators/${id}`, data);
};

export const deleteOperator = async (id: string) => {
  await axios.delete(`${import.meta.env.VITE_API_URL}/operators/${id}`);
};
