export interface Entity {
  contracting_authority_id: number; // ✅ necessario per fetch delle commesse
  contracting_authority_name: string;
  email: string;
  phone: string;
  company_name: string;
}
