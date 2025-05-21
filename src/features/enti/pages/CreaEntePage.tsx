import { useNavigate } from 'react-router-dom';
import { Card, message } from 'antd';
import { creaEntity } from '../api/entitiesApi';
import EntityForm from '../components/EntityForm';

const CreaEntePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values: any) => {
    try {
      await creaEntity(values);
      message.success('Ente creato con successo');
      navigate('/enti');
    } catch {
      message.error('Errore durante la creazione dell’ente');
    }
  };

  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Card style={{ width: '100%', maxWidth: 600 }}>

        <EntityForm
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          submitLabel="Crea Ente"
          title="🏛 Crea Nuovo Ente"
        />
      </Card>
    </div>
  );
};

export default CreaEntePage;
