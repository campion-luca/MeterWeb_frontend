import client from '../../../api/client';

export const getOperatorProcurements = async (userId: number) => {
  const res = await client.get(`/operators-procurements/by-operator/${userId}`);
  return res.data;
};
