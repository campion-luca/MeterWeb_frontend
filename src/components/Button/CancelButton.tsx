import { Button } from 'antd';
import { CloseCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

interface CancelButtonProps {
  text?: string; // Testo personalizzabile (default: Annulla)
}

const CancelButton: React.FC<CancelButtonProps> = ({ text = 'Annulla' }) => {
  const navigate = useNavigate();

  return (
    <Button
      danger
      icon={<CloseCircleOutlined />}
      onClick={() => navigate(-1)}
    >
      {text}
    </Button>
  );
};

export default CancelButton;
