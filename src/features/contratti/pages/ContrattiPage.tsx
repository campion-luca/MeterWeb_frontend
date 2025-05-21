import { useEffect, useState } from 'react';
import { Typography, Divider, Button, Modal, Spin, message, Input } from 'antd';
import { getContracts, deleteContract, type Contract } from '../api/contrattiApi';
import ContractTable from '../components/ContractTable';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined } from '@ant-design/icons';
import ButtonBack from '../../../components/Button/ButtonBack';

const ContrattiPage = () => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const loadContracts = async () => {
    setLoading(true);
    try {
      const data = await getContracts();
      setContracts(data);
    } catch (err) {
      message.error('Errore durante il caricamento dei contratti');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContracts();
  }, []);

  const handleEdit = (contract: Contract) => {
    navigate(`/contratti/modifica/${contract.employment_contract_id}`);
  };

  const handleDeleteRequest = (contract: Contract) => {
    setSelectedContract(contract);
    setDeleteModalVisible(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedContract) return;
    try {
      await deleteContract(Number(selectedContract.employment_contract_id));
      message.success('Contratto eliminato con successo');
      loadContracts();
    } catch (err) {
      message.error('Errore durante l\'eliminazione del contratto');
    } finally {
      setDeleteModalVisible(false);
      setSelectedContract(null);
    }
  };

  const filteredContracts = contracts.filter((c) => {
    const nome = c.user?.masterData?.first_name ?? '';
    const cognome = c.user?.masterData?.last_name ?? '';
    const matricola = c.user?.user_number ?? '';
    const stato = c.is_active ? 'attivo' : 'terminato';
  
    return (
      `${nome} ${cognome}`.toLowerCase().includes(search.toLowerCase()) ||
      matricola.toLowerCase().includes(search.toLowerCase()) ||
      stato.includes(search.toLowerCase())
    );
  });
  

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/contratti/crea')}>
          Crea Contratto
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ fontWeight: 800 }}>
          📝 Lista Contratti
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Gestisci, visualizza e crea i contratti associati agli operatori
        </Typography.Paragraph>
        <Divider />
      </div>

      <Input.Search
        placeholder="Cerca per nome o matricola..."
        allowClear
        style={{ width: 400, marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <Spin size="large" style={{ display: 'block', margin: '0 auto' }} />
      ) : (
        <ContractTable
          data={filteredContracts}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />
      )}

      <Modal
        title="Conferma eliminazione"
        open={deleteModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={() => setDeleteModalVisible(false)}
        okText="Sì, elimina"
        cancelText="Annulla"
        okButtonProps={{ danger: true }}
      >
        {selectedContract && (
          <p>
            Vuoi davvero eliminare il contratto associato a{' '}
            <strong>
              {selectedContract.user?.masterData?.first_name} {selectedContract.user?.masterData?.last_name}
            </strong>?
          </p>
        )}
      </Modal>
    </div>
  );
};

export default ContrattiPage;
