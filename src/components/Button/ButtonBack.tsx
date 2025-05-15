import { Button } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';

interface ButtonBackProps {
  label?: string;
  type?: 'default' | 'primary' | 'link' | 'text' | 'dashed';
  danger?: boolean;
}

const ButtonBack = ({ label = 'Indietro', type = 'default', danger = false }: ButtonBackProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBackOneLevel = () => {
    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length > 1) {
      pathParts.pop();
      const newPath = '/' + pathParts.join('/');
      navigate(newPath);
    } else {
      navigate('/'); // Se già alla radice
    }
  };

  return (
    <Button
      icon={<ArrowLeftOutlined />}
      onClick={handleBackOneLevel}
      type={type}
      danger={danger}
    >
      {label}
    </Button>
  );
};

export default ButtonBack;
