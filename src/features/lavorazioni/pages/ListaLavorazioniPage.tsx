import { useEffect, useState } from 'react';
import { Typography, Divider, Spin, message } from 'antd';
import { getLavorazioni } from '../api/lavorazioniApi';
import LavorazioniTable from '../components/LavorazioniTable';
import ButtonBack from '../../../components/Button/ButtonBack';
import type { Lavorazione } from '../../../types/lavorazione';

const ListaLavorazioniPage = () => {
  const [lavorazioni, setLavorazioni] = useState<Lavorazione[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLavorazioni = async () => {
    try {
      setLoading(true);
      const data = await getLavorazioni();
      const attive = data.filter((lav: Lavorazione) => lav.is_active); // filtro attive
      setLavorazioni(attive);
    } catch (err) {
      message.error('Errore durante il caricamento delle lavorazioni');
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    loadLavorazioni();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <ButtonBack danger />
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Typography.Title level={2} style={{ fontWeight: 800 }}>
          🛠️ Lista Lavorazioni
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Tutte le lavorazioni filtrate per commessa selezionata
        </Typography.Paragraph>
        <Divider />
      </div>

      {loading ? (
        <Spin size="large" style={{ display: 'block', margin: '0 auto' }} />
      ) : (
        <LavorazioniTable data={lavorazioni} />
      )}
    </div>
  );
};

export default ListaLavorazioniPage;
