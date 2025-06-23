import { Row, Col, Card } from 'antd';

type CardItem = {
  id: number;
  title: string;
  description: string;
  image: string;
  onClick?: () => void;
};

type CardGridProps = {
  items: CardItem[];
};




const CardGrid = ({ items }: CardGridProps) => {

  return (
    <div style={{ width: '100%', maxWidth: 1200 }}>
      <Row gutter={[24, 24]} justify="center">
        {items.map((item) => (
          <Col key={item.id} xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={<img alt={item.title} src={item.image} style={{ height: 200, objectFit: 'scale-down' }} />}
              onClick={() => {
                               localStorage.setItem('itemTitle', item.title);
                               localStorage.setItem('itemId', `${item.id}`)
                               item.onClick?.();
                              }} // salvo il title della card cliccata !!!
            >
              <Card.Meta title={item.title} description={item.description} />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default CardGrid;