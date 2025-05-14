import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';

interface ButtonBackProps {
  label?: string;
  type?: 'default' | 'primary' | 'link' | 'text' | 'dashed';
  danger?: boolean;
}

const ButtonBack = ({ label = 'Indietro', type = 'default', danger = false }: ButtonBackProps) => {
  const navigate = useNavigate();
  return (
    <Button
      icon={<ArrowLeftOutlined />}
      onClick={() => navigate(-1)}
      type={type}
      danger={danger}
    >
      {label}
    </Button>
  );
};

export default ButtonBack;
