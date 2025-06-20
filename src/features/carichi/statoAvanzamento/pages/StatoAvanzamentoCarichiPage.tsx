import { useState, useEffect } from 'react';
import { Card, List, Typography, Divider, Spin, message } from 'antd';
import { getLavorazioni } from '../../../lavorazioni/api/lavorazioniApi';
import { getCarichiPerLavorazione } from '../api/carichiApi';
import { useAuth } from '../../../../providers/AuthProvider';
import TabellaCarichi from '../components/TabellaCarichi';
import type { Lavorazione } from '../../../../types/lavorazione';
import ButtonBack from '../../../../components/Button/ButtonBack';

const StatoAvanzamentoCarichiPage = () => {
  const { token } = useAuth();
  const [lavorazioni, setLavorazioni] = useState<Lavorazione[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [carichi, setCarichi] = useState([]);
  const [loadingLavorazioni, setLoadingLavorazioni] = useState(true);
  const [loadingCarichi, setLoadingCarichi] = useState(false);

  useEffect(() => {
    const fetchLavorazioni = async () => {
      try {
        if (!token) return;
        const data = await getLavorazioni();
        setLavorazioni(data.filter((lav: Lavorazione) => lav.is_active));
      } catch {
        message.error('Errore nel caricamento delle lavorazioni');
      } finally {
        setLoadingLavorazioni(false);
      }
    };
    fetchLavorazioni();
  }, [token]);

  const handleSelect = async (workName: string) => {
    setSelected(workName);
    setLoadingCarichi(true);
    try {
      const dati = await getCarichiPerLavorazione(workName, token!);
      setCarichi(dati);
    } catch {
      message.error('Errore nel caricamento dei carichi');
    } finally {
      setLoadingCarichi(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
      <ButtonBack danger />
    </div>
      <Typography.Title level={2} style={{ textAlign: 'center' }}>
        📦 Stato Avanzamento Carichi
      </Typography.Title>
      <Divider />
      {loadingLavorazioni ? (
        <Spin />
      ) : (
        <List
          header="Seleziona una lavorazione"
          bordered
          dataSource={lavorazioni}
          renderItem={(item) => (
            <List.Item onClick={() => handleSelect(item.work_name)} style={{ cursor: 'pointer' }}>
              <Typography.Text>{item.work_name}</Typography.Text>
            </List.Item>
          )}
          style={{ marginBottom: 24 }}
        />
      )}

      {selected && (
        <Card title={`Carichi per lavorazione: ${selected}`}>
          {loadingCarichi ? <Spin /> : <TabellaCarichi carichi={carichi} />}
        </Card>
      )}
    </div>
  );
};

export default StatoAvanzamentoCarichiPage;
