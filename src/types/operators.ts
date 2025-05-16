export interface OperatorPayload {
    operator_id: string;
    first_name: string;
    last_name: string;
    username: string;
    password?: string; // opzionale quando modifichi
    email?: string;
    phone?: string;
    role_id: string;
  }
  
  export interface Operator {
    operator_id: string;
    first_name: string;
    last_name: string;
    username: string;
    email?: string;
    phone?: string;
    role: {
      role_id: string;
      role_name: string;
    };
  }
  