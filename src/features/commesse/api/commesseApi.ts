import client from '../../../api/client';

export const getCommesseByEnte = async (enteId: number) => {
  const res = await client.get('/procurements');
  return res.data.filter((p: any) => p.contracting_authority_id === enteId);
};

export const deleteCommessa = async (id: number) => {
  await client.delete(`/procurements/${id}`);
};

export const creaCommessa = async (payload: any) => {
  const res = await client.post('/procurements', payload);
  return res.data;
};

export const aggiornaCommessa = async (id: number, payload: any) => {
  const res = await client.put(`/procurements/${id}`, payload);
  return res.data;
};
