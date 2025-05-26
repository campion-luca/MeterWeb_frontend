import { Table, Button, Row, Col, Typography, message } from 'antd';
import { useEffect, useState } from 'react';
import { getOperators } from '../../operatori/api/operatorsApi';
import { getCommesseByEnte } from '../../commesse/api/commesseApi';
import { associaOperatoreACommesse } from '../api/associazioneApi';

export const AssociazioneForm = () => {
  const [operatori, setOperatori] = useState([]);
  const [commesse, setCommesse] = useState([]);
  const [selectedOperatorKeys, setSelectedOperatorKeys] = useState<React.Key[]>([]);
  const [selectedCommessaKeys, setSelectedCommessaKeys] = useState<React.Key[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const op = await getOperators();
        const cm = await getCommesseByEnte(1); // 🔁 o cambia con tutte
        setOperatori(op);
        setCommesse(cm);
      } catch (e) {
        message.error('Errore nel caricamento dati');
      }
    };
    loadData();
  }, []);

  const handleAssocia = async () => {
    try {
      for (const operatorId of selectedOperatorKeys) {
        await associaOperatoreACommesse(Number(operatorId), selectedCommessaKeys as number[]);
      }
      message.success('Associazione completata!');
      setSelectedOperatorKeys([]);
      setSelectedCommessaKeys([]);
    } catch {
      message.error('Errore durante l\'associazione');
    }
  };

  const operatorColumns = [
    {
      title: 'Nome',
      render: (record: any) => `${record.masterData?.first_name} ${record.masterData?.last_name}`,
    },
    {
      title: 'Matricola',
      dataIndex: 'user_number',
    },
  ];

  const commessaColumns = [
    {
      title: 'Nome',
      dataIndex: 'procurement_name',
    },
    {
      title: 'Descrizione',
      dataIndex: 'description',
    },
  ];

  return (
    <>
      <Typography.Title level={4}>Seleziona Operatori</Typography.Title>
      <Table
        rowKey={(r) => r.masterData?.user_id}
        rowSelection={{
          selectedRowKeys: selectedOperatorKeys,
          onChange: setSelectedOperatorKeys,
        }}
        columns={operatorColumns}
        dataSource={operatori}
        pagination={{ pageSize: 5 }}
      />

      <Typography.Title level={4} style={{ marginTop: 32 }}>Seleziona Commesse</Typography.Title>
      <Table
        rowKey="procurement_id"
        rowSelection={{
          selectedRowKeys: selectedCommessaKeys,
          onChange: setSelectedCommessaKeys,
        }}
        columns={commessaColumns}
        dataSource={commesse}
        pagination={{ pageSize: 5 }}
      />

      <Row justify="center" style={{ marginTop: 24 }}>
        <Col>
          <Button type="primary" onClick={handleAssocia} disabled={!selectedOperatorKeys.length || !selectedCommessaKeys.length}>
            Associa selezioni
          </Button>
        </Col>
      </Row>
    </>
  );
};
