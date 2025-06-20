import { useNavigate, useParams } from 'react-router-dom';
import { Typography, Row, Col, Card } from 'antd';
import PageHeaderDettaglio from '../components/PageHeaderDettaglio';

const contenutiPerTitle: Record<string, Array<{ id: string; title: string; description: string; path: string }>> = {
  lavorazioni: [
    { id: 'a', title: 'Importazione Dati', description: 'Contenuto di dettaglio A1', path: '/dettagli/lavorazioni/a' },
    { id: 'b', title: 'Stato Avanzamento', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni/lista' },
    { id: 'c', title: 'Esportazione Dati', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni/a3' },
    { id: 'd', title: 'Storico Lavorazioni', description: 'Contenuto di dettaglio A2', path: '/dettagli/lavorazioni/a4' },
  ],
  carichi: [
    { id: 'a', title: 'Creazione Carichi', description: 'Contenuto di dettaglio B1', path: '/dettagli/carichi/b1' },
    { id: 'b', title: 'Assegnazione Carichi', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/assegnazioneC' },
    { id: 'c', title: 'Modifica Carichi', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/b2' },
    { id: 'd', title: 'Stato Avanzamento', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/statoavanzamento' },
  ],
  visite:[
    { id: 'a', title: 'Visualizza', description: 'Contenuto di dettaglio B1', path: '/dettagli/carichi/b1' },
    { id: 'b', title: 'Storico Visite', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/b2' },
    { id: 'c', title: 'Extra', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/b2' },
    { id: 'c', title: 'Teleletture', description: 'Contenuto di dettaglio B2', path: '/dettagli/visite/teleletture' },
  ],
  utenze:[
    { id: 'a', title: 'Dettaglio', description: 'Contenuto di dettaglio B1', path: '/dettagli/carichi/b1' },
    { id: 'b', title: 'Appuntamenti', description: 'Contenuto di dettaglio B2', path: '/dettagli/carichi/b2' },
  ],
  operatori: [
    { id: 'a', title: 'Ruoli', description: 'Lista e descrizione dei ruoli', path: '/dettagli/operatori/ruoli' },
    { id: 'b', title: 'Lista Operatori', description: 'Lista tutti gli operatori, crea, modifica ed elimina gli operatori', path: '/dettagli/operatori/lista-operatori' },
    { id: 'c', title: 'Operatori Per Commessa', description: 'Lista di tutti gli operatori', path: '/dettagli/operatori/associazione'},
    { id: 'd', title: 'Contratti', description: 'Lista di tutti i contratti, crea, modifica ed elimina i contratti', path: '/dettagli/operatori/contratti'}
  ],
  "configurazione-generale": [
    { id: 'a', title: 'Adiende Di Lettura', description: 'Lista, creazione, modifica ed elimina delle aziende di lettura', path: '/dettagli/configurazione-generale/aziende' },
    { id: 'b', title: 'Enti E Commesse', description: 'Lista di tutti gli Operatori', path: '/dettagli/configurazione-generale/enti' }
  ]
  };
  
  const DettagliCard = () => {
    const { title } = useParams<{ title: string }>();
    const navigate = useNavigate();
  
    const contenuti = contenutiPerTitle[title?.toLowerCase() || ''] || [];
  
    const handleCardClick = (path: string) => {
      navigate(path);
    };
  
    return (
      <div style={{ padding: 24 }}>
        <PageHeaderDettaglio title={title || ''} />
  
        {contenuti.length > 0 ? (
          <Row gutter={[16, 16]}>
            {contenuti.map((item) => (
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