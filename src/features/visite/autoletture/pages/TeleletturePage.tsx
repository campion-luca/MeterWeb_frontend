// src/features/autoletture/pages/TeleletturePage.tsx
import { useEffect, useState } from 'react';
import { Typography, Spin, message } from 'antd';
import { getAutoletture } from '../api/telelettureApi';
import AutolettureTable from '../components/TelelettureTable';
import ButtonBack from '../../../../components/Button/ButtonBack';

const TeleletturePage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getAutoletture();
      setData(res);
    } catch {
      message.error('Errore durante il caricamento delle autoletture');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ padding: 24 }}>
            <div style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
        <ButtonBack danger/>
      </div>
      <Typography.Title level={2} style={{ textAlign: 'center' }}>
        📥 Teleletture ricevute
      </Typography.Title>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <AutolettureTable data={data} />
      )}
    </div>
  );
};

export default TeleletturePage;
