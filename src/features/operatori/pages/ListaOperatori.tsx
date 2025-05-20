import { useEffect, useState } from 'react';
import { Typography, Spin, Divider, Button, message, Modal } from 'antd';
import { getOperators, deleteOperator } from '../api/operatorsApi';
import { useNavigate } from 'react-router-dom';
import OperatorTable from '../components/OperatorTable';
import type { Operator } from '../components/OperatorTable';
import { PlusOutlined } from '@ant-design/icons';
import ButtonBack from '../../../components/Button/ButtonBack';

const ListaOperatoriPage = () => {
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(null);

  const navigate = useNavigate();

  const loadOperators = async () => {
    try {
      setLoading(true);
      const data = await getOperators();
      setOperators(data);
    } catch (error) {
      message.error('Errore durante il caricamento operatori.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOperators();
  }, []);

  const handleDeleteRequest = (operator: Operator) => {
    setSelectedOperator(operator);
    setDeleteModalVisible(true);
  };


  const handleDeleteConfirm = async () => {
    if (!selectedOperator) return;
  
    const userId = selectedOperator.masterData?.user_id;
    if (!userId) {
      message.error('ID operatore mancante o non valido.');
      return;
    }
  
    try {
      await deleteOperator(userId);
      message.success('Operatore eliminato');
      await loadOperators(); // aspetta il refresh
      setDeleteModalVisible(false);
      setSelectedOperator(null); // reset
    } catch (error) {
      console.error('Errore durante eliminazione:', error);
      message.error("Errore durante l'eliminazione operatore.");
    }
  };
  

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/operatori/crea')}>
          Crea Operatore
        </Button>
      </div>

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
          onEdit={(record) => navigate(`/operatori/modifica/${String(record.user_id)}`)}
          onDelete={(record) => handleDeleteRequest(record)}
        />
      )}

      <Modal
        title="Sei sicuro?"
        open={deleteModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={() => setDeleteModalVisible(false)}
        okText="Sì, elimina"
        okButtonProps={{ danger: true }}
        cancelText="Annulla"
      >
{selectedOperator && (
  <p>
    Vuoi davvero eliminare{' '}
    <strong>
      {selectedOperator.masterData?.first_name ?? 'operatore senza nome'}
    </strong>
    ?
  </p>
)}


      </Modal>
    </div>
  );
};

export default ListaOperatoriPage;
