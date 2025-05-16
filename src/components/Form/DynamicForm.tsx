import { Form, Input, Select, Button, Space, InputNumber, DatePicker, Upload} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useEffect } from 'react';
import CancelButton from '../Button/CancelButton';
import type { Rule } from 'antd/es/form';

const { Option } = Select;

type FieldType = 'text' | 'email' | 'password' | 'select' | 'number' | 'textarea' | 'date' | 'file';

export interface DynamicFormField {
  label: string;
  name: string;
  type: FieldType;
  required?: boolean;
  options?: { label: string; value: string | number }[]; // per select
  disabled?: boolean;
  placeholder?: string;
  rules?: Rule[];
}

interface DynamicFormProps<T> {
  fields: DynamicFormField[];
  initialValues?: T;
  onSubmit: (data: T) => void;
  submitLabel?: string;
  showCancel?: boolean;
  onCancel?: () => void;
}

const DynamicForm = <T extends object>({
  fields,
  initialValues,
  onSubmit,
  submitLabel = 'Salva',
  showCancel = true,
  onCancel,
}: DynamicFormProps<T>) => {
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
           const rules: Rule[] = [
            ...(field.required ? [{ required: true, message: 'Campo obbligatorio' }] : []),
            ...(field.rules ?? []),
          ];

        switch (field.type) {
          case 'select':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <Select placeholder={field.placeholder} disabled={field.disabled}>
                  {field.options?.map((opt) => (
                    <Option key={opt.value} value={opt.value}>
                      {opt.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            );
          case 'password':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <Input.Password placeholder={field.placeholder} disabled={field.disabled} />
              </Form.Item>
            );
          case 'number':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <InputNumber placeholder={field.placeholder} disabled={field.disabled} style={{ width: '100%' }} />
              </Form.Item>
            );
          case 'textarea':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <Input.TextArea placeholder={field.placeholder} disabled={field.disabled} />
              </Form.Item>
            );
          case 'date':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            );
          case 'file':
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules} valuePropName="file">
                <Upload beforeUpload={() => false}>
                  <Button icon={<UploadOutlined />}>Carica file</Button>
                </Upload>
              </Form.Item>
            );
          default:
            return (
              <Form.Item key={field.name} label={field.label} name={field.name} rules={rules}>
                <Input placeholder={field.placeholder} disabled={field.disabled} type={field.type} />
              </Form.Item>
            );
        }
      })}

      <Form.Item>
        <Space style={{ display: 'flex', justifyContent: 'space-between' }}>
          {showCancel && (
            <CancelButton />
    
          )}
          <Button type="primary" htmlType="submit">
            {submitLabel}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default DynamicForm;
