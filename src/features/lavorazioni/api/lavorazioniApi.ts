import client from '../../../api/client';

export const getLavorazioni = async () => {
  const res = await client.get('/works');
  return res.data;
};
