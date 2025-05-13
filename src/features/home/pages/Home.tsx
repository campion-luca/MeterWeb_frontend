import { Layout, Empty } from 'antd';
import lavoratori from '../../../assets/workes.png';
import CardGrid from '../components/CardGrid';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;

const menuItems = [
  { id: 1, title: 'Lavorazioni', description: 'Gestione contatori acqua', image: lavoratori },
  { id: 2, title: 'Carichi', description: 'Gestione carichi', image: lavoratori },
  { id: 3, title: 'Operatori', description: 'Gestione letturisti', image: lavoratori },
  { id: 4, title: 'Visite', description: 'Gestione letturisti', image: lavoratori },
  { id: 5, title: 'Archiviazione', description: 'Gestione documenti', image: lavoratori },
  { id: 6, title: 'Utenze', description: 'Gestione utenti e accessi', image: lavoratori },
];

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-');

const Home = () => {
  const navigate = useNavigate();

  const itemsWithNavigation = menuItems.map((item) => ({
    ...item,
    onClick: () => navigate(`/dettagli/${slugify(item.title)}`),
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
