import client from  '../../../api/client';// la tua istanza Axios

export const login = async (username: string, password: string) => {
  const response = await client.post('/auth/login', { username, password });
  return response.data; // dove c'è il token
};
