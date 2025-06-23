import { useNavigate, useParams } from 'react-router-dom';
import { Typography, Row, Col, Card } from 'antd';
import PageHeaderDettaglio from '../components/PageHeaderDettaglio';
import { useTranslation } from 'react-i18next';
import { useEffect, useRef } from 'react';


  const DettagliCard = () => {

    interface MenuItem {
    title: string;
    description: string;
    id: string;
    label: string;
    }

    const { title } = useParams<{ title: string }>(); // il "title" lo prende direttamente dal path in cui sono, quindi sempre italiano!!
    const navigate = useNavigate();

    const handleCardClick = (path: string) => {
    navigate(path);
    };

    const { t , i18n } = useTranslation();
    const rawMenu = t(`${title}.menu`, { returnObjects: true });  // ricevo le sotto cards del title tipo "lavorazioni" e ricevo le sue cards
    
  // MAPPING -----------------------------------------------------------------------
    const itemsWithNavigation = Array.isArray(rawMenu)
    ? rawMenu.map((item: any, index: number) => ({
    ...item,
    key: index,
  }))
  : [];
  //-----------------------------------------------------------------------
    const isFirstRun = useRef(true);

    // USE EFFECT LISTENER --------------------------------------------------
      useEffect(() => {
      if (isFirstRun.current) {  // component did mount OFF
      isFirstRun.current = false;
      return;
    }
      const handleLanguageChange = () => {
      const itemVerify = localStorage.getItem('itemId');
      if (itemVerify !== null) {
        const itemIdNum = Number(itemVerify);
        const updatedMenu = i18n.t('home.menu', { returnObjects: true }) as MenuItem[];
        const itemFinale = updatedMenu[itemIdNum - 1]?.title;

        if (itemFinale) {
          localStorage.setItem('itemTitle', itemFinale);
          console.log('LINGUA CAMBIATA, TITLE CAMBIATO', itemFinale);
        }
      }
    };

    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange); // pulizia
    };
  }, [i18n]);
// ----------------------------------------------------------------------

    return (
    
    <div style={{ padding: 24 }}>
        <PageHeaderDettaglio title={localStorage.getItem('itemTitle') || ''} /> 
  
  
        {itemsWithNavigation.length > 0 ? (
          <Row gutter={[16, 16]}>
            {itemsWithNavigation.map((item) => (
              <Col key={item.id} xs={24} sm={12} md={8}>
                <Card
                  hoverable
                  title={item.title}
                  onClick={() => handleCardClick(item.path)}
                >
                  {item.description}
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Typography.Text>Nessun dettaglio disponibile per questa voce.</Typography.Text>
        )}
      </div>
    );
  };
  
  export default DettagliCard;