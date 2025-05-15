import axios from "axios";


export interface Company {
    company_code: string;
    company_name: string;
    tax_code: string;
    email: string;
    phone: string;
    entities: {
        entity_id: string;
        entity_name: string;
        email: string;
        phone: string;
    }[];
}

export const getCompanies = async () => {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/companies`);
    return response.data
}