import { Typography } from 'antd';
import ButtonBackHome from '../../../components/Button/ButtonBackHome';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

interface PageHeaderDettaglioProps {
  title: string;
}

const PageHeaderDettaglio = ({ title }: PageHeaderDettaglioProps) => {

  const { t } = useTranslation();

  const rawMenu = t('bottoni.menu', { returnObjects: true });

  const itemsWithNavigation = Array.isArray(rawMenu)
    ? rawMenu.map((item: any) => ({
        ...item,
      }))
    : [];

    // ARRIVA 1 STEP IN RITARDO A MENO DI CARICAMENTO DELLA PAGINA
    useEffect(()=>{
      console.log('USE EFFECT CAMBIO TITOLO ANDATO')
    }, [localStorage.getItem('itemTitle')]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
 
      {itemsWithNavigation[0] && (
        <ButtonBackHome danger text={itemsWithNavigation[0].title} />
      )}

      <Typography.Title
        level={2}
        style={{ flexGrow: 1, textAlign: 'center', margin: 0, fontWeight: 700 }}
      >
        Dettaglio: {(title)}
      </Typography.Title>

      <div style={{ width: 32 }} />
    </div>
  );
};

export default PageHeaderDettaglio;