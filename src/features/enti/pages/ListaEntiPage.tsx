import { useEffect, useState } from 'react';
import {
  Typography,
  Divider,
  Button,
  Modal,
  Spin,
  message,
  Drawer,
  Input,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { getEntities, deleteEntity } from '../api/entitiesApi';
import { useNavigate } from 'react-router-dom';
import CommesseList from '../../commesse/pages/CommesseList';
import ButtonBack from '../../../components/Button/ButtonBack';
import EntiTable from '../components/EntiTable';
import type { Entity } from '../../../types/entity.d';

const ListaEntiPage = () => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [search, setSearch] = useState('');

  const navigate = useNavigate();

  const loadEntities = async () => {
    try {
      setLoading(true);
      const data = await getEntities();
      setEntities(data);
    } catch {
      message.error('Errore nel caricamento degli enti.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntities();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!selectedEntity) return;
    try {
      await deleteEntity(selectedEntity.contracting_authority_id);
      message.success('Ente eliminato con successo');
      setDeleteModalVisible(false);
      setSelectedEntity(null);
      await loadEntities();
    } catch {
      message.error('Errore eliminazione ente');
    }
  };

  const filteredEntities = entities.filter((ente) => {
    return (
      ente.contracting_authority_name.toLowerCase().includes(search.toLowerCase()) ||
      ente.email?.toLowerCase().includes(search.toLowerCase()) ||
      ente.company_name?.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/enti/crea')}>
          Crea Ente
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ fontWeight: 800 }}>
          🏛 Lista Enti
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Visualizza, modifica ed elimina gli enti, oppure gestisci le relative commesse
        </Typography.Paragraph>
        <Divider />
      </div>

      <Input.Search
        placeholder="Cerca per nome ente, email o azienda..."
        allowClear
        style={{  width: 400, marginBottom: 16  }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <Spin size="large" style={{ display: 'block', margin: '0 auto' }} />
      ) : (
        <EntiTable
          data={filteredEntities}
          onEdit={(ente) => navigate(`/enti/modifica/${ente.contracting_authority_id}`)}
          onDelete={(ente) => {
            setSelectedEntity(ente);
            setDeleteModalVisible(true);
          }}
          onViewCommesse={(ente) => {
            setSelectedEntity(ente);
            setDrawerVisible(true);
          }}
        />
      )}

      <Modal
        open={deleteModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={() => setDeleteModalVisible(false)}
        title="Conferma eliminazione"
        okButtonProps={{ danger: true }}
        okText="Sì, elimina"
        cancelText="Annulla"
      >
        <p>
          Vuoi davvero eliminare l'ente{' '}
          <strong>{selectedEntity?.contracting_authority_name}</strong>?
        </p>
      </Modal>

      <Drawer
        title={`📄 Commesse - ${selectedEntity?.contracting_authority_name ?? ''}`}
        placement="right"
        width={600}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        {selectedEntity && (
          <CommesseList contractingAuthorityId={selectedEntity.contracting_authority_id} />
        )}
      </Drawer>
    </div>
  );
};

export default ListaEntiPage;
