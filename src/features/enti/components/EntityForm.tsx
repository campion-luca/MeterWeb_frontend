import { Typography } from 'antd';
import DynamicForm, { type DynamicFormField } from '../../../components/Form/DynamicForm';

export interface EntityFormValues {
  contracting_authority_name: string;
  company_name: string;
  email: string;
  phone: string;
}

interface EntityFormProps {
  initialValues?: EntityFormValues;
  onSubmit: (values: EntityFormValues) => void;
  onCancel: () => void;
  submitLabel?: string;
  title?: string;
}

const fields: DynamicFormField[] = [
  {
    name: 'contracting_authority_name',
    label: 'Nome Ente',
    type: 'text',
    required: true,
  },
  {
    name: 'company_name',
    label: 'Ragione Sociale',
    type: 'text',
    required: true,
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

const EntityForm = ({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Salva',
  title,
}: EntityFormProps) => {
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
