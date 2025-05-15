import { Layout, Empty } from 'antd';
import lavoratori from '../../../assets/workes.png';
import CardGrid from '../components/CardGrid';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;

const menuItems = [
  { id: 1, title: 'Lavorazioni', slug: 'lavorazioni', description: 'Gestione contatori acqua', image: lavoratori },
  { id: 2, title: 'Carichi', slug: 'carichi', description: 'Gestione carichi', image: lavoratori },
  { id: 3, title: 'Operatori', slug: 'operatori', description: 'Gestione letturisti', image: lavoratori },
  { id: 4, title: 'Visite', slug: 'visite', description: 'Gestione letturisti', image: lavoratori },
  { id: 5, title: 'Archiviazione', slug: 'archiviazione', description: 'Gestione documenti', image: lavoratori },
  { id: 6, title: 'Utenze', slug: 'utenze', description: 'Gestione utenti e accessi', image: lavoratori },
  { id: 7, title: 'Configurazione Generale', slug: 'configurazione-generale', description: 'Gestione aziende, enti e commesse', image: lavoratori },
];


//const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-');

const Home = () => {
  const navigate = useNavigate();

  const itemsWithNavigation = menuItems.map((item) => ({
    ...item,
    onClick: () => navigate(`/dettagli/${item.slug}`),
  }));

  return (
    <Content
      style={{
        minHeight: 'calc(100vh - 80px)',
        padding: '24px 0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {itemsWithNavigation.length > 0 ? (
          <CardGrid items={itemsWithNavigation} />
        ) : (
          <Empty description="Nessun risultato trovato" style={{ marginTop: '100px' }} />
        )}
      </div>
    </Content>
  );
};

export default Home;
