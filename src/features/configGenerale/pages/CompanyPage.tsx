import { Typography, Divider, Button } from 'antd';
import { useEffect, useState } from 'react';
import { getCompanies } from '../api/companiesAPi';
import type { Company } from '../api/companiesAPi';
import GenericTable from '../../../components/Table/GenericTable';
import { useNavigate } from 'react-router-dom';
import ButtonBack from '../../../components/Button/ButtonBack';
import { PlusOutlined } from '@ant-design/icons';


const CompanyPage = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        const data = await getCompanies();
        setCompanies(data);
      } catch (error) {
        console.error('Errore nel recupero delle aziende:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const columns = [
    {
      title: 'Codice Azienda',
      dataIndex: 'company_code',
      key: 'company_code',
    },
    {
      title: 'Nome Azienda',
      dataIndex: 'company_name',
      key: 'company_name',
    },
    {
      title: 'Partita IVA',
      dataIndex: 'tax_code',
      key: 'tax_code',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Telefono',
      dataIndex: 'phone',
      key: 'phone',
    },
  ];

  return (
    <div style={{ padding: 24 }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger/>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/configurazione-generale/crea')}>
          Crea Azienda
        </Button>
      </div>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ marginBottom: 8, fontWeight: 800, fontSize: '2.2rem', color: '#1f1f1f' }}>
          Aziende Di Lettura
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Crea e visualizza le Aziende della piattaforma
        </Typography.Paragraph>
        <Divider />
      </div>
      <GenericTable
        dataSource={companies}
        columns={columns}
        rowKey="company_code"
        pageSize={5}
      />
    </div>
  );
};

export default CompanyPage;
