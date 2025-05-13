import { Card, Form, Input, Button } from 'antd';

type Props = {
  onSubmit: (values: { username: string; password: string }) => void;
  loading?: boolean;
};

const LoginForm = ({ onSubmit, loading = false }: Props) => {
  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Card title="Login" style={{ width: 400 }}>
        <Form
          layout="vertical"
          initialValues={{ username: '', password: '' }}
          onFinish={onSubmit}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Inserisci username' }]}
          >
            <Input placeholder="Inserisci username" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Inserisci password' }]}
          >
            <Input.Password placeholder="Inserisci password" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Accedi
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LoginForm;
