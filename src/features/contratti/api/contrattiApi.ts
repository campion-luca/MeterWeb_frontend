import client from '../../../api/client'; // Usa il tuo client Axios con token

const BASE_URL = `${import.meta.env.VITE_API_URL}/employment-contracts`;

export interface Contract {
  employment_contract_id: any;
  contract_id: number;
  hire_date: string;
  termination_date: string;
  is_active: boolean;
  user: {
    user_number: string;
    masterData: {
      first_name: string;
      last_name: string;
    };
  };
}

export interface ContractPayload {
  user_id: number;
  hire_date: string;
  termination_date: string;
  is_active: boolean;
}

export interface UpdateContractPayload {
  hire_date: string;
  termination_date: string;
  is_active: boolean;
}

export const getContracts = async (): Promise<Contract[]> => {
  const response = await client.get(BASE_URL);
  return response.data;
};

export const getContractById = async (id: string): Promise<Contract> => {
  const response = await client.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const createContract = async (data: ContractPayload): Promise<void> => {
  await client.post(BASE_URL, data);
};

export const updateContract = async (id: string, data: UpdateContractPayload): Promise<void> => {
  await client.put(`${BASE_URL}/${id}`, data);
};

export const deleteContract = async (id: number): Promise<void> => {
  await client.delete(`${BASE_URL}/${id}`);
};

export const getUsersForContract = async (): Promise<{ user_id: number; first_name: string; last_name: string }[]> => {
  const response = await client.get(`${import.meta.env.VITE_API_URL}/operators/only-user`);
  return response.data;
};
