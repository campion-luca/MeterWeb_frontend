import { useEffect, useState } from 'react';
import { Typography, Spin, Divider, Button, message, Input } from 'antd';
import { getAutoletture } from '../api/telelettureApi';
import TelelettureTable from '../components/TelelettureTable';
import ButtonBack from '../../../../components/Button/ButtonBack';
import type { Telelettura } from '../../../../types/telelettura';

const TeleletturePage = () => {
  const [data, setData] = useState<Telelettura[]>([]);
  const [filteredData, setFilteredData] = useState<Telelettura[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [grouped, setGrouped] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getAutoletture();
      setData(res);
      setFilteredData(res);
    } catch {
      message.error('Errore durante il caricamento delle teleletture');
    } finally {
      setLoading(false);
    }
  };

  const handleGroupToggle = () => {
    if (!grouped) {
      const groupedData = Object.values(
        data.reduce((acc, curr) => {
          const key = `${curr.matricola}_${curr.costruttore}`;
          if (!acc[key]) {
            acc[key] = { ...curr };
          }
          return acc;
        }, {} as Record<string, Telelettura>)
      );
      setFilteredData(groupedData);
    } else {
      setFilteredData(data);
    }
    setGrouped(!grouped);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    setFilteredData(
      data.filter(
        (el) =>
          el.matricola.toLowerCase().includes(lowerSearch) ||
          el.costruttore.toLowerCase().includes(lowerSearch)
      )
    );
  }, [search, data]);

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
        <Button onClick={handleGroupToggle} type={grouped ? 'default' : 'primary'}>
          {grouped ? '🔓 Mostra tutte' : '🔒 Raggruppa per Matricola e Costruttore'}
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ marginBottom: 8, fontWeight: 800, fontSize: '2.2rem', color: '#1f1f1f' }}>
          📥 Teleletture ricevute
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Visualizza le letture ricevute dal letturista in campo
        </Typography.Paragraph>
        <Divider />
      </div>

      <Input.Search
        placeholder="Cerca per matricola o costruttore..."
        allowClear
        style={{ width: '100%', maxWidth: 400, marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <TelelettureTable data={filteredData} />
      )}
    </div>
  );
};

export default TeleletturePage;
