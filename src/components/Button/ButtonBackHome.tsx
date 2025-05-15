import { Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

interface ButtonBackHomeProps {
  text?: string; // Testo personalizzabile (default: Indietro)
  danger?: boolean;
}

const ButtonBackHome: React.FC<ButtonBackHomeProps> = ({ text = 'Indietro', danger=false }) => {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate('/home'); // Sempre porta in home
  };

  return (
    <Button
      icon={<ArrowLeftOutlined />}
      onClick={handleBackHome}
      danger={danger}
      type="default"
    >
      {text}
    </Button>
  );
};

export default ButtonBackHome;
