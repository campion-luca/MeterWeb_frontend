import { Typography, message } from 'antd';
import { creaCommessa } from '../api/commesseApi';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

interface Props {
  contractingAuthorityId: number;
  onSuccess: () => void;
  onCancel: () => void;
}

const fields: DynamicFormField[] = [
  { name: 'procurement_name', label: 'Nome Commessa', type: 'text', required: true },
  { name: 'description', label: 'Descrizione', type: 'textarea' },
  { name: 'start_date', label: 'Data Inizio', type: 'date', required: true },
  { name: 'end_date', label: 'Data Fine', type: 'date', required: true },
];

const CreaCommessaForm = ({ contractingAuthorityId, onSuccess, onCancel }: Props) => {
  const handleSubmit = async (values: any) => {
    try {
      await creaCommessa({
        ...values,
        contracting_authority_id: contractingAuthorityId,
      });
      message.success('Commessa creata');
      onSuccess();
    } catch {
      message.error('Errore creazione commessa');
    }
  };

  return (
    <>
      <Typography.Title level={4}>➕ Nuova Commessa</Typography.Title>
      <DynamicForm
        fields={fields}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        submitLabel="Crea"
      />
    </>
  );
};

export default CreaCommessaForm;
