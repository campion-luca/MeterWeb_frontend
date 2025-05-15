import { Form, Input, Button, Select, Spin, message, Space } from 'antd';
import { useEffect, useState } from 'react';
import axios from 'axios';
import CancelButton from '../../../components/Button/CancelButton';

const { Option } = Select;

interface FormOperatoreProps {
  initialValues?: any;
  onSubmit: (data: any) => void;
}

interface Role {
  role_id: string;
  role_name: string;
}

const FormOperatore = ({ initialValues, onSubmit }: FormOperatoreProps) => {
  const [form] = Form.useForm();
  const [roles, setRoles] = useState<Role[]>([]);
  const [loadingRoles, setLoadingRoles] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/roles`);
        setRoles(response.data);
      } catch (error) {
        message.error('Errore nel caricamento dei ruoli');
      } finally {
        setLoadingRoles(false);
      }
    };

    fetchRoles();
  }, []);

  const handleFinish = (values: any) => {
    onSubmit(values);
  };

  return (
    <>
      {loadingRoles ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin size="large" /></div>
      ) : (
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            ...initialValues,
            role_id: initialValues?.role?.role_id || initialValues?.role_id,
          }}
          onFinish={handleFinish}
        >
          <Form.Item label="ID Operatore" name="operator_id" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Nome" name="first_name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Cognome" name="last_name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Username" name="username" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Password" name="password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: false, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Telefono" name="phone" rules={[{ required: false }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Ruolo" name="role_id" rules={[{ required: true }]}>
            <Select placeholder="Seleziona ruolo" placement="bottomLeft"  disabled={!!initialValues} >
              {roles.map((role) => (
                <Option key={role.role_id} value={role.role_id}>
                  {role.role_name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Space style={{ display: 'flex', justifyContent: 'space-between' }}>
            <CancelButton  />
              <Button type="primary" htmlType="submit">
                {initialValues ? 'Aggiorna Operatore' : 'Crea Operatore'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      )}
    </>
  );
};

export default FormOperatore;
