import { Card } from 'antd';

type Props = {
  title: string;
  description: string;
  image: string;
  onClick: () => void;
};

const { Meta } = Card;

const MenuCard = ({ title, description, image, onClick }: Props) => {
  return (
    <Card
      hoverable
      cover={<img alt={title} src={image} style={{ objectFit: 'cover', height: 180 }} />}
      onClick={onClick}
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      bodyStyle={{ padding: 16 }}
    >
      <Meta
        title={title}
        description={<span style={{ color: 'rgba(0, 0, 0, 0.45)' }}>{description}</span>}
      />
    </Card>
  );
};

export default MenuCard;
