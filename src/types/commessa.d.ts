import type { Dayjs } from 'dayjs';

export interface Commessa {
  procurement_id: number;
  procurement_name: string;
  contracting_authority_id: number;
  start_date: string;
  end_date: string;
  description: string;
}

export interface CommessaForm extends Omit<Commessa, 'start_date' | 'end_date'> {
  start_date: Dayjs;
  end_date: Dayjs;
}
