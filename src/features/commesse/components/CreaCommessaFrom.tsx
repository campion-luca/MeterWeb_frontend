import type { CommessaForm } from '../../../types/commessa.d';
import { Typography, message } from 'antd';
import { creaCommessa, aggiornaCommessa } from '../api/commesseApi';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

interface Props {
  contractingAuthorityId: number;
  onSuccess: () => void;
  onCancel: () => void;
  initialValues?: CommessaForm;
}

const fields: DynamicFormField[] = [
  { name: 'procurement_name', label: 'Nome Commessa', type: 'text', required: true },
  { name: 'description', label: 'Descrizione', type: 'textarea' },
  { name: 'start_date', label: 'Data Inizio', type: 'date', required: true },
  { name: 'end_date', label: 'Data Fine', type: 'date', required: true },
];

const CreaCommessaForm = ({
  contractingAuthorityId,
  onSuccess,
  onCancel,
  initialValues,
}: Props) => {
  const handleSubmit = async (values: any) => {
    try {
      const payload = {
        ...values,
        start_date: values.start_date.format('YYYY-MM-DD'),
        end_date: values.end_date.format('YYYY-MM-DD'),
      };

      if (initialValues?.procurement_id) {
        await aggiornaCommessa(initialValues.procurement_id, payload);
        message.success('Commessa aggiornata');
      } else {
        await creaCommessa({
          ...payload,
          contracting_authority_id: contractingAuthorityId,
        });
        message.success('Commessa creata');
      }

      onSuccess();
    } catch {
      message.error('Errore salvataggio commessa');
    }
  };

  return (
    <>
      <Typography.Title level={4}>
        {initialValues ? '✏️ Modifica Commessa' : '➕ Nuova Commessa'}
      </Typography.Title>
      <DynamicForm
        fields={fields}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        submitLabel={initialValues ? 'Salva' : 'Crea'}
      />
    </>
  );
};

export default CreaCommessaForm;
