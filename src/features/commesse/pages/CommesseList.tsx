import { useEffect, useState } from 'react';
import { List, Button, Spin, message, Modal } from 'antd';
import { getCommesseByEnte, deleteCommessa } from '../api/commesseApi';
import type { Commessa } from '../../../types/commessa.d';
import CreaCommessaForm from '../components/CreaCommessaFrom';
import { useNavigate } from 'react-router-dom';

interface Props {
  contractingAuthorityId: number;
}

const CommesseList = ({ contractingAuthorityId }: Props) => {
  const [commesse, setCommesse] = useState<Commessa[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCommessa, setSelectedCommessa] = useState<Commessa | null>(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const navigate = useNavigate();

  const loadCommesse = async () => {
    try {
      setLoading(true);
      const data = await getCommesseByEnte(contractingAuthorityId);
      setCommesse(data);
    } catch {
      message.error('Errore caricamento commesse');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCommesse();
  }, [contractingAuthorityId]);

  const handleDelete = async () => {
    if (!selectedCommessa) return;
    try {
      await deleteCommessa(selectedCommessa.procurement_id);
      message.success('Commessa eliminata');
      setDeleteModalVisible(false);
      await loadCommesse();
    } catch {
      message.error('Errore eliminazione commessa');
    }
  };

  return loading ? (
    <Spin />
  ) : (
    <>
      <Button
        type="primary"
        style={{ marginBottom: 16 }}
        onClick={() => setShowCreateForm(true)}
      >
        ➕ Nuova Commessa
      </Button>

      {showCreateForm ? (
        <CreaCommessaForm
          contractingAuthorityId={contractingAuthorityId}
          onSuccess={() => {
            setShowCreateForm(false);
            loadCommesse();
          }}
          onCancel={() => setShowCreateForm(false)} // ✅ solo torna alla lista
        />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={commesse}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button
                  type="link"
                  onClick={() => navigate(`/commesse/modifica/${item.procurement_id}`)}
                >
                  ✏️ Modifica
                </Button>,
                <Button
                  type="link"
                  danger
                  onClick={() => {
                    setSelectedCommessa(item);
                    setDeleteModalVisible(true);
                  }}
                >
                  🗑 Elimina
                </Button>,
              ]}
            >
              <List.Item.Meta
                title={item.procurement_name}
                description={
                  <>
                    📅 {item.start_date} → {item.end_date} <br />
                    📄 {item.description}
                  </>
                }
              />
            </List.Item>
          )}
        />
      )}

      <Modal
        open={deleteModalVisible}
        onOk={handleDelete}
        onCancel={() => setDeleteModalVisible(false)}
        okButtonProps={{ danger: true }}
        title="Conferma eliminazione"
        okText="Elimina"
        cancelText="Annulla"
      >
        <p>
          Vuoi eliminare la commessa{' '}
          <strong>{selectedCommessa?.procurement_name}</strong>?
        </p>
      </Modal>
    </>
  );
};

export default CommesseList;
