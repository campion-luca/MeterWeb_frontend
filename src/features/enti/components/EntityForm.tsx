import { Typography } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';
import type { Company } from '../../configGenerale/api/companiesAPi';

export interface EntityFormValues {
  contracting_authority_name: string;
  company_id: number;
  email: string;
  phone: string;
}

interface EntityFormProps {
  initialValues?: EntityFormValues;
  onSubmit: (values: EntityFormValues) => void;
  onCancel: () => void;
  companies: Company[]; // 🔁
  submitLabel?: string;
  title?: string;
}

const EntityForm = ({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Salva',
  title,
  companies,
}: EntityFormProps) => {
  const fields: DynamicFormField[] = [
    {
      name: 'contracting_authority_name',
      label: 'Nome Ente',
      type: 'text',
      required: true,
    },
    {
      name: 'company_id',
      label: 'Azienda di Lettura',
      type: 'select',
      required: true,
      options: companies.map((c) => ({
        label: c.company_name,
        value: c.company_id,
      })),
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Telefono',
      type: 'text',
      required: true,
    },
  ];

  return (
    <>
      {title && (
        <Typography.Title level={4} style={{ textAlign: 'center' }}>
          {title}
        </Typography.Title>
      )}
      <DynamicForm
        fields={fields}
        initialValues={initialValues}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitLabel={submitLabel}
      />
    </>
  );
};

export default EntityForm;
