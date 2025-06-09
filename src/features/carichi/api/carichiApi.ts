import axios from 'axios';

export const getCarichiPerLavorazione = async (workName: string, token: string) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/loads`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: { work_name: workName },
  });
  return res.data;
};
