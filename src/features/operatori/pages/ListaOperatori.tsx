import { useEffect, useState } from 'react';
import { Typography, Spin, Divider, Button, message, Modal } from 'antd';
import { getOperators, deleteOperator } from '../api/operatorsApi';
import { useNavigate } from 'react-router-dom';
import OperatorTable from '../components/OperatorTable';
import { PlusOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const ListaOperatoriPage = () => {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Carica operatori
  const loadOperators = async () => {
    try {
      setLoading(true);
      const data = await getOperators();
      setOperators(data);
    } catch (error) {
      console.error('Errore caricamento operatori:', error);
      message.error('Errore durante il caricamento operatori.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOperators();
  }, []);

  // Elimina operatore con conferma
  const handleDelete = (operatorId: string) => {
    Modal.confirm({
      title: 'Sei sicuro?',
      content: 'Questa azione eliminerà definitivamente l\'operatore.',
      okText: 'Sì, elimina',
      okButtonProps: { danger: true },
      cancelText: 'Annulla',
      onOk: async () => {
        try {
          await deleteOperator(operatorId);
          message.success('Operatore eliminato');
          loadOperators();
        } catch (error) {
          console.error('Errore eliminazione:', error);
          message.error('Errore durante l\'eliminazione operatore.');
        }
      },
    });
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Bottoni azioni pagina */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Button danger icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          Indietro
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/operatori/crea')}>
          Crea Operatore
        </Button>
      </div>

      {/* Titolo */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ marginBottom: 8, fontWeight: 800, fontSize: '2.2rem', color: '#1f1f1f' }}>
          👥 Lista Operatori
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Gestisci, visualizza, crea e modifica gli operatori della piattaforma
        </Typography.Paragraph>
        <Divider />
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <OperatorTable
          data={operators}
          onEdit={(record) => navigate(`/operatori/modifica/${record.operator_id}`)}
          onDelete={(record) => handleDelete(record.operator_id)}
        />
      )}
    </div>
  );
};

export default ListaOperatoriPage;
