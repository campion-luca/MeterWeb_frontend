import { useEffect, useState } from 'react';
import { Table, Button, Spin, Modal, message, Typography, Drawer } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { getEntities, deleteEntity } from '../api/entitiesApi';
import CommesseList from '../../commesse/pages/CommesseList';
import { useNavigate } from 'react-router-dom';
import type { Entity } from '../../../types/entity.d'; // <-- Da creare se non esiste
import ButtonBack from '../../../components/Button/ButtonBack';

const ListaEntiPage = () => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);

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

  const handleDeleteRequest = (entity: Entity) => {
    setSelectedEntity(entity);
    setDeleteModalVisible(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEntity) return;
    try {
      await deleteEntity(selectedEntity.contracting_authority_id);
      message.success('Ente eliminato con successo');
      setDeleteModalVisible(false);
      setSelectedEntity(null);
      await loadEntities();
    } catch (err: any) {
      message.error(`Errore eliminazione: ${err?.message ?? 'Generico'}`);
    }
  };

  const openCommesseDrawer = (entity: Entity) => {
    setSelectedEntity(entity);
    setDrawerVisible(true);
  };

  const columns = [
    {
      title: 'Ente',
      dataIndex: 'contracting_authority_name',
      key: 'contracting_authority_name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
    },
    {
      title: 'Azienda',
      dataIndex: 'company_name',
    },
    {
      title: 'Azioni',
      render: (_: any, record: Entity) => (
        <>
          <Button onClick={() => openCommesseDrawer(record)} type="link">📄 Commesse</Button>
          <Button type="link" onClick={() => navigate(`/enti/modifica/${record.contracting_authority_id}`)}>✏️ Modifica</Button>
          <Button danger onClick={() => handleDeleteRequest(record)} type="link">🗑 Elimina</Button>
        </>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
      <ButtonBack danger />
      <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/enti/crea')}>
        Crea Ente
      </Button>
    </div>

      <Typography.Title level={2}>🏛 Lista Enti</Typography.Title>

      {loading ? (
        <Spin size="large" />
      ) : (
        <Table
          rowKey="contracting_authority_id"
          dataSource={entities}
          columns={columns}
          pagination={{ pageSize: 10 }}
        />
      )}

      <Modal
        open={deleteModalVisible}
        onOk={handleDeleteConfirm}
        onCancel={() => setDeleteModalVisible(false)}
        title="Sei sicuro?"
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
