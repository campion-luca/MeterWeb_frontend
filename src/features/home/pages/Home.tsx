import { Layout, Empty } from 'antd';
import { useTranslation } from 'react-i18next';
import lavoratori from '../../../assets/homeImages/workes.png';
import work_img from '../../../assets/homeImages/work.png';
import operator_img from '../../../assets/homeImages/operator.png';
import load_img from '../../../assets/homeImages/load.png';
import visit_img from '../../../assets/homeImages/visite.png';
import config_img from '../../../assets/homeImages/config.png';
import utenze_img from '../../../assets/homeImages/utenze.png';
import CardGrid from '../components/CardGrid';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;

const Home = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const images = [
    work_img,
    load_img,
    operator_img,
    visit_img,
    lavoratori,
    utenze_img,
    config_img,
  ];

  const rawMenu = t('home.menu', { returnObjects: true });

  const itemsWithNavigation = Array.isArray(rawMenu)
    ? rawMenu.map((item: any, index: number) => ({
        ...item,
        image: images[index],
        onClick: () =>
          navigate(
            `/dettagli/${item.title
              .toLowerCase()
              .replace(/\s+/g, '-')
              .replace(/[àèéìòù]/g, (c) =>
                ({
                  à: 'a',
                  è: 'e',
                  é: 'e',
                  ì: 'i',
                  ò: 'o',
                  ù: 'u',
                }[c])
              )}`
          ),
      }))
    : [];

  return (
    <Content
      className="bg-white dark:bg-gray-900"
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
          <Empty description={t('home.empty')} style={{ marginTop: '100px' }} />
        )}
      </div>
    </Content>
  );
};

export default Home;
