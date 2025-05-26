import { useEffect, useState } from 'react';
import {
  Typography,
  Spin,
  Button,
  Table,
  Card,
  Row,
  Col,
  Input,
} from 'antd';
import { getOperators } from '../../operatori/api/operatorsApi';
import { associateOperatorToProcurement } from '../api/associazioneApi';
import type { Operator } from '../../operatori/components/OperatorTable';
import type { Commessa } from '../../../types/commessa.d';
import { getProcurements } from '../../commesse/api/commesseApi';
import ButtonBack from '../../../components/Button/ButtonBack';

const AssociazionePage = () => {
  const [operators, setOperators] = useState<Operator[]>([]);
  const [commesse, setCommesse] = useState<Commessa[]>([]);
  const [filteredOperators, setFilteredOperators] = useState<Operator[]>([]);
  const [filteredCommesse, setFilteredCommesse] = useState<Commessa[]>([]);
  const [operatorSearch, setOperatorSearch] = useState('');
  const [commessaSearch, setCommessaSearch] = useState('');
  const [selectedOperatorKeys, setSelectedOperatorKeys] = useState<number[]>([]);
  const [selectedCommessaKeys, setSelectedCommessaKeys] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<'success' | 'error' | 'warning' | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ops, comms] = await Promise.all([getOperators(), getProcurements()]);
      setOperators(ops);
      setCommesse(comms);
      setFilteredOperators(ops);
      setFilteredCommesse(comms);
    } catch {
      setFeedbackMessage('Errore durante il caricamento dei dati');
      setFeedbackType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleAssocia = async () => {
    if (!selectedOperatorKeys.length || !selectedCommessaKeys.length) {
      setFeedbackMessage('⚠️ Seleziona almeno un operatore e una commessa');
      setFeedbackType('warning');
      return;
    }

    try {
      await Promise.all(
        selectedOperatorKeys.flatMap((operatorId) =>
          selectedCommessaKeys.map((procurementId) =>
            associateOperatorToProcurement({ operatorId, procurementId })
          )
        )
      );

      setFeedbackMessage('✅ Associazione eseguita con successo');
      setFeedbackType('success');
      setSelectedOperatorKeys([]);
      setSelectedCommessaKeys([]);
    } catch (err: any) {
      if (err?.response?.status === 409) {
        setFeedbackMessage('⚠️ L’operatore è già associato a questa commessa');
        setFeedbackType('warning');
      } else {
        setFeedbackMessage('❌ Errore durante l’associazione');
        setFeedbackType('error');
      }
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const filtered = operators.filter((r) =>
      `${r.masterData?.first_name ?? ''} ${r.masterData?.last_name ?? ''}`
        .toLowerCase()
        .includes(operatorSearch.toLowerCase())
    );
    setFilteredOperators(filtered);
  }, [operatorSearch, operators]);

  useEffect(() => {
    const filtered = commesse.filter((c) =>
      c.procurement_name.toLowerCase().includes(commessaSearch.toLowerCase())
    );
    setFilteredCommesse(filtered);
  }, [commessaSearch, commesse]);

  const operatorColumns = [
    {
      title: 'Nome',
      sorter: (a: Operator, b: Operator) => {
        const nameA = `${a.masterData?.first_name ?? ''} ${a.masterData?.last_name ?? ''}`;
        const nameB = `${b.masterData?.first_name ?? ''} ${b.masterData?.last_name ?? ''}`;
        return nameA.localeCompare(nameB);
      },
      render: (r: Operator) => (
        <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>
          {r.masterData?.first_name ?? ''} {r.masterData?.last_name ?? ''}
        </div>
      ),
    },
    {
      title: 'Matricola',
      dataIndex: 'user_number',
    },
    {
      title: 'Città',
      render: (r: Operator) => r.masterData?.city ?? 'N/D',
    },
    {
      title: 'Provincia',
      render: (r: Operator) => r.masterData?.province ?? 'N/D',
    },
  ];

  const commessaColumns = [
    {
      title: 'Nome',
      dataIndex: 'procurement_name',
      sorter: (a: Commessa, b: Commessa) =>
        a.procurement_name.localeCompare(b.procurement_name),
      render: (text: string) => (
        <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{text}</div>
      ),
    },
    {
      title: 'Descrizione',
      dataIndex: 'description',
    },
    {
      title: 'Inizio',
      dataIndex: 'start_date',
    },
    {
      title: 'Fine',
      dataIndex: 'end_date',
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
        <ButtonBack danger />
      </div>

      <Typography.Title level={2} style={{ textAlign: 'center', fontSize: '2rem' }}>
        🔗 Associa Operatori a Commesse
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ textAlign: 'center' }}>
        Seleziona uno o più operatori e commesse da associare tra loro.
      </Typography.Paragraph>

      {loading ? (
        <Spin size="large" />
      ) : (
        <>
          <Row gutter={24}>
            <Col span={12}>
              <Card
                title={
                  <Row justify="space-between" align="middle">
                    <Col>👥 Operatori</Col>
                    <Col>
                      <Input.Search
                        placeholder="Cerca..."
                        allowClear
                        size="small"
                        value={operatorSearch}
                        onChange={(e) => setOperatorSearch(e.target.value)}
                        style={{ width: 180 }}
                      />
                    </Col>
                  </Row>
                }
                variant="outlined"
              >
                <Table
                  rowKey={(r) => r.masterData?.user_id ?? ''}
                  rowSelection={{
                    selectedRowKeys: selectedOperatorKeys,
                    onChange: (keys) => setSelectedOperatorKeys(keys as number[]),
                  }}
                  dataSource={filteredOperators}
                  columns={operatorColumns}
                  pagination={{ pageSize: 6 }}
                />
              </Card>
            </Col>

            <Col span={12}>
              <Card
                title={
                  <Row justify="space-between" align="middle">
                    <Col>📄 Commesse</Col>
                    <Col>
                      <Input.Search
                        placeholder="Cerca..."
                        allowClear
                        size="small"
                        value={commessaSearch}
                        onChange={(e) => setCommessaSearch(e.target.value)}
                        style={{ width: 180 }}
                      />
                    </Col>
                  </Row>
                }
                variant="outlined"
              >
                <Table
                  rowKey="procurement_id"
                  rowSelection={{
                    selectedRowKeys: selectedCommessaKeys,
                    onChange: (keys) => setSelectedCommessaKeys(keys as number[]),
                  }}
                  dataSource={filteredCommesse}
                  columns={commessaColumns}
                  pagination={{ pageSize: 6 }}
                />
              </Card>
            </Col>
          </Row>

          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Button
              type="primary"
              onClick={handleAssocia}
              disabled={!selectedOperatorKeys.length || !selectedCommessaKeys.length}
            >
              ➕ Associa Selezionati
            </Button>

            {/* ✅ Messaggio feedback */}
            {feedbackMessage && (
              <div
                style={{
                  marginTop: 12,
                  color:
                    feedbackType === 'success'
                      ? 'green'
                      : feedbackType === 'error'
                      ? 'red'
                      : 'orange',
                  fontWeight: 500,
                }}
              >
                {feedbackMessage}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AssociazionePage;
