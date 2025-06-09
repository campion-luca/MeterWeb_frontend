import axios from 'axios';

export const getLavorazioni = async (token: string) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/works`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
