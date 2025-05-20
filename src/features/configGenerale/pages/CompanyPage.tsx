import { Typography, Divider, Button, Modal, message, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { getCompanies, deleteCompany, type Company } from '../api/companiesAPi';
import CompanyTable from '../components/CompanyTable';
import { useNavigate } from 'react-router-dom';
import ButtonBack from '../../../components/Button/ButtonBack';
import { PlusOutlined } from '@ant-design/icons';

const CompanyPage = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState<boolean>(false);
  const navigate = useNavigate();

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const data = await getCompanies();
      setCompanies(data);
    } catch (error) {
      message.error('Errore nel recupero delle aziende');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleEdit = (company: Company) => {
    navigate(`/configurazione-generale/modifica/${company.company_id}`);
  };

  const handleDeleteRequest = (company: Company) => {
    setSelectedCompany(company);
    setDeleteModalVisible(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCompany) return;
    try {
      await deleteCompany(selectedCompany.company_id);
      message.success('Azienda eliminata con successo');
      await fetchCompanies();
    } catch (err) {
      message.error('Errore durante l\'eliminazione');
    } finally {
      setDeleteModalVisible(false);
      setSelectedCompany(null);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/configurazione-generale/crea')}>
          Crea Azienda
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ marginBottom: 8, fontWeight: 800, fontSize: '2.2rem', color: '#1f1f1f' }}>
          Aziende di Lettura
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Crea e visualizza le Aziende della piattaforma
        </Typography.Paragraph>
        <Divider />
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <CompanyTable
          data={companies}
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
        {selectedCompany && (
          <p>
            Vuoi davvero eliminare l'azienda <strong>{selectedCompany.company_name}</strong>?
          </p>
        )}
      </Modal>
    </div>
  );
};

export default CompanyPage;
