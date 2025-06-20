import client from '../../../../api/client';

export const ottieniLavorazioni = async () => {
  const res = await client.get('/works');
  return res.data;
};

export const ottieniCarichiPerLavorazione = async (nomeLavorazione: string) => {
  const res = await client.get('/loads', {
    params: { work_name: nomeLavorazione },
  });
  return res.data;
};

export const assegnaOperatoreACarico = async (
  idCarico: number,
  idOperatore: number,
  dataInizio: string | null = null,
  dataFine: string | null = null
) => {
  const res = await client.post('/load-assignments', {
    load: idCarico,
    user: idOperatore,
    assigned_date: dataInizio,
    deassigned_date: dataFine,
  });
  return res.data;
};
