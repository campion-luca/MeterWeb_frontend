import axios from 'axios';

export const getOperators = async () => {
  const response = await axios.get(`${import.meta.env.VITE_API_URL}/operators`);
  return response.data;
};
