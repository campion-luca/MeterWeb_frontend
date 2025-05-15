import { Typography } from 'antd';
import ButtonBackHome from '../../../components/Button/ButtonBackHome';

interface PageHeaderDettaglioProps {
  title: string;
}

const formatTitle = (title: string) => {
  // Rimuove trattini e mette in maiuscolo le iniziali
  return title
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const PageHeaderDettaglio = ({ title }: PageHeaderDettaglioProps) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
      <ButtonBackHome danger  text='Torna alla Home' />
      <Typography.Title level={2} style={{ flexGrow: 1, textAlign: 'center', margin: 0, fontWeight: 700 }}>
        Dettaglio: {formatTitle(title)}
      </Typography.Title>
      {/* Placeholder per bilanciare lo spazio del button a destra */}
      <div style={{ width: 32 }} />
    </div>
  );
};

export default PageHeaderDettaglio;
