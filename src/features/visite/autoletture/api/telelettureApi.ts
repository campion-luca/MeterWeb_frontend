// src/features/autoletture/api/autolettureApi.ts
import client from '../../../../api/client';

export const getAutoletture = async () => {
  const response = await client.get('/autoletture');
  return response.data;
};
