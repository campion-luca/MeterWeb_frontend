import axios from 'axios';

export const getOperatorProcurements = async (token: string) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/operators-procurements/by-operator`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};


export const setSelectedProcurement = async (procurementId: number, token: string) => {
  const res = await axios.post(
    `${import.meta.env.VITE_API_URL}/operators/set-procurement`,
    { procurementId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};