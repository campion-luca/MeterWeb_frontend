
import client from '../../../api/client';

export const associateOperatorToProcurement = async ({
  operatorId,
  procurementId,
}: {
  operatorId: number;
  procurementId: number;
}) => {
  return await client.post('/operators-procurements', {
    operatorId,
    procurementId,
  });
};
