import client from '../../../api/client';

export const getEntities = async () => {
  const res = await client.get('/entities');
  return res.data;
};

export const deleteEntity = async (id: number) => {
  await client.delete(`/entities/${id}`);
};

export const creaEntity = async (payload: any) => {
    const res = await client.post('/entities', payload);
    return res.data;
  };