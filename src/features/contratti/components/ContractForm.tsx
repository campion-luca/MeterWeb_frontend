import { Form, Input, Button, DatePicker, Select, Space } from 'antd';
import type { Rule } from 'antd/es/form';
import { useEffect } from 'react';
import CancelButton from '../../../components/Button/CancelButton';

const { Option } = Select;

export interface ContractFormField {
  label: string;
  name: string;
  type: 'date' | 'select';
  required?: boolean;
  disabled?: boolean;
  options?: { label: string; value: string | number }[];
}

interface ContractFormProps<T> {
  fields: ContractFormField[];
  initialValues?: T;
  onSubmit: (data: T) => void;
  submitLabel?: string;
  onCancel?: () => void;
}

const ContractForm = <T extends object>({
  fields,
  initialValues,
  onSubmit,
  submitLabel = 'Salva',
  onCancel,
}: ContractFormProps<T>) => {
  const [form] = Form.useForm<T>();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, form]);

  const handleFinish = (values: T) => {
    onSubmit(values);
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      {fields.map((field) => {
        const rules: Rule[] = field.required
          ? [{ required: true, message: 'Campo obbligatorio' }]
          : [];

        if (field.type === 'select') {
          return (
            <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
              <Select
                showSearch
                optionFilterProp="label"
                disabled={field.disabled}
                placeholder="Seleziona..."
                filterOption={(input, option) =>
                  (option?.label as string).toLowerCase().includes(input.toLowerCase())
                }
              >
                {field.options?.map(opt => (
                  <Option key={opt.value} value={opt.value} label={opt.label}>
                    {opt.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          );
        }

        if (field.type === 'date') {
          return (
            <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
              <DatePicker format="YYYY-MM-DD" style={{ width: '100%' }} />
            </Form.Item>
          );
        }

        return null;
      })}

      <Form.Item>
        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          {onCancel && <CancelButton />}
          <Button type="primary" htmlType="submit">
            {submitLabel}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default ContractForm;
