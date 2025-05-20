import axios from 'axios';

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/companies`;

/**
 * Interfaccia completa di Company usata nella lista
 */
export interface Company {
  company_id: number; // ✅ ID primario per routing/API
  company_code: string;
  company_name: string;
  tax_code: string;
  email?: string;
  phone?: string;
}


/**
 * Interfaccia payload per create/update company (può essere più semplice rispetto alla lista)
 */
export interface CompanyPayload {
  company_code: string;
  company_name: string;
  tax_code: string;
  email?: string;
  phone?: string;
}

/**
 * Recupera tutte le aziende
 */
export const getCompanies = async (): Promise<Company[]> => {
  const response = await axios.get<Company[]>(`${API_BASE_URL}`);
  return response.data;
};

/**
 * Recupera una azienda tramite company_code (usata in modifica)
 */
export const getCompanyByCode = async (companyCode: string): Promise<CompanyPayload> => {
  const response = await axios.get<CompanyPayload>(`${API_BASE_URL}/${companyCode}`);
  return response.data;
};

/**
 * Aggiorna una azienda
 */
export const updateCompany = async (companyId: string, data: CompanyPayload): Promise<CompanyPayload> => {
  const response = await axios.put(`${API_BASE_URL}/${companyId}`, data);
  return response.data;
};

/**
 * Crea una nuova azienda
 */
export const createCompany = async (data: CompanyPayload): Promise<CompanyPayload> => {
  const response = await axios.post(`${API_BASE_URL}`, data);
  return response.data;
};

/*
*Elimina Azienda
*/ 
export const deleteCompany = async (companyId: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${companyId}`);
};
