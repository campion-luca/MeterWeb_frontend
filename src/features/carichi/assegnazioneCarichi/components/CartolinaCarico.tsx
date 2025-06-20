import { useDroppable } from '@dnd-kit/core';
import { Card, Tag } from 'antd';

export const CartolinaCarico = ({ carico, children }: any) => {
  const { setNodeRef, isOver } = useDroppable({ id: `carico-${carico.load_id}` });

  return (
    <div ref={setNodeRef} style={{ marginBottom: 16 }}>
      <Card
        title={carico.load_name}
        style={{
          border: isOver ? '2px dashed green' : '1px solid #ccc',
          backgroundColor: isOver ? '#f6ffed' : 'white',
        }}
        extra={<Tag color={carico.is_active ? 'green' : 'red'}>{carico.is_active ? 'Attivo' : 'Non attivo'}</Tag>}
      >
        <p>📦 Quantità: {carico.quantity}</p>
        <p>📅 Data: {carico.load_date}</p>
        {children}
      </Card>
    </div>
  );
};
