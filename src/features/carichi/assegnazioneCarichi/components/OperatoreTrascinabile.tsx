import { useDraggable } from '@dnd-kit/core';
import { Card } from 'antd';

export const OperatoreTrascinabile = ({ operatore }: any) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `operatore-${operatore.user_id}`,
    data: operatore,
  });

  const style = {
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    cursor: 'move',
    marginBottom: 12,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <Card size="small" hoverable>
        👤 {operatore.masterData?.first_name} {operatore.masterData?.last_name}
      </Card>
    </div>
  );
};
