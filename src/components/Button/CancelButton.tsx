import { Button } from 'antd';
import { CloseCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

interface CancelButtonProps {
  text?: string; // Testo personalizzabile (default: Annulla)
  icon?: React.ReactNode; // Icona personalizzabile (default: CloseCircleOutlined)
}

const CancelButton: React.FC<CancelButtonProps> = ({
  text = 'Annulla',
  icon = <CloseCircleOutlined />,
}) => {
  const navigate = useNavigate();

  return (
    <Button
      danger
      icon={icon}
      onClick={() => navigate(-1)}
    >
      {text}
    </Button>
  );
};

export default CancelButton;
