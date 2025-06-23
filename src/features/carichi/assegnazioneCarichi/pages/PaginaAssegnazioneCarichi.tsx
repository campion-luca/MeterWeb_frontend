import { DndContext } from '@dnd-kit/core';
import { Select, Row, Col, Typography, message, Button, Alert } from 'antd';
import { useAssegnazioneCarichi } from '../hooks/useAssegnazioneCarichi';
import { CartolinaCarico } from '../components/CartolinaCarico';
import { OperatoreTrascinabile } from '../components/OperatoreTrascinabile';
import { assegnaOperatoreACarico } from '../api/carichiApi';
import { useState } from 'react';
import ButtonBack from '../../../../components/Button/ButtonBack';

const PaginaAssegnazioneCarichi = () => {
  const {
    lavorazioni,
    lavorazioneSelezionata,
    setLavorazioneSelezionata,
    carichi,
    operatori,
  } = useAssegnazioneCarichi();

  const [operatoriAssegnati, setOperatoriAssegnati] = useState<Record<number, any>>({});
  const [triggerAggiorna, setTriggerAggiorna] = useState(0);
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [tipoMessaggio, setTipoMessaggio] = useState<'success' | 'error' | 'warning' | null>(null);

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const idOperatore = active?.data?.current?.user_id;
    const idCarico = parseInt(over.id.replace('carico-', ''));

    try {
      await assegnaOperatoreACarico(idCarico, idOperatore, null, null);
      message.success('✅ Operatore assegnato con successo');
      setMessaggio('✅ Operatore assegnato con successo');
      setTipoMessaggio('success');
      setOperatoriAssegnati((prev) => ({ ...prev, [idCarico]: active.data.current }));
      setTriggerAggiorna((t) => t + 1);
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Errore durante l\'assegnazione';
      const status = err?.response?.status;

      if (status === 400 && msg.includes('already assigned')) {
        message.warning('⚠️ Operatore già assegnato a questo carico');
        setMessaggio('⚠️ Operatore già assegnato a questo carico');
        setTipoMessaggio('warning');
      } else if (status === 404 && msg.includes('Load')) {
        message.error('❌ Carico non trovato');
        setMessaggio('❌ Carico non trovato');
        setTipoMessaggio('error');
      } else if (status === 404 && msg.includes('User')) {
        message.error('❌ Operatore non trovato');
        setMessaggio('❌ Operatore non trovato');
        setTipoMessaggio('error');
      } else {
        message.error('❌ Errore durante l\'assegnazione');
        setMessaggio('❌ Errore durante l\'assegnazione');
        setTipoMessaggio('error');
      }
    }
  };

  const handleDisassocia = (idCarico: number) => {
    setOperatoriAssegnati((prev) => {
      const updated = { ...prev };
      delete updated[idCarico];
      return updated;
    });
    setMessaggio('ℹ️ Operatore disassociato dal carico');
    setTipoMessaggio('warning');
  };

  return (
    <div style={{ padding: 24 }}>
      <ButtonBack danger />
      <Typography.Title level={3}>🚚 Assegna Carichi</Typography.Title>
      <Select
        placeholder="Seleziona Lavorazione"
        value={lavorazioneSelezionata}
        onChange={setLavorazioneSelezionata}
        style={{ width: 300, marginBottom: 24 }}
      >
        {lavorazioni.map((w: any) => (
          <Select.Option key={w.work_id} value={w.work_name}>
            {w.work_name}
          </Select.Option>
        ))}
      </Select>

      {messaggio && tipoMessaggio && (
        <Alert
          message={messaggio}
          type={tipoMessaggio}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      <DndContext key={triggerAggiorna} onDragEnd={handleDragEnd}>
        <Row gutter={24}>
          <Col span={12}>
            <Typography.Title level={4}>📦 Carichi</Typography.Title>
            {carichi.map((carico: any) => (
              <CartolinaCarico key={carico.load_id} carico={carico}>
                {operatoriAssegnati[carico.load_id] && (
                  <div style={{ marginTop: 12 }}>
                    <Typography.Text strong>
                      👷‍♂️ Assegnato a:
                    </Typography.Text>{' '}
                    {operatoriAssegnati[carico.load_id].masterData?.first_name} {operatoriAssegnati[carico.load_id].masterData?.last_name}
                    <Button
                      type="link"
                      danger
                      size="small"
                      onClick={() => handleDisassocia(carico.load_id)}
                    >
                      Disassocia
                    </Button>
                  </div>
                )}
              </CartolinaCarico>
            ))}
          </Col>

          <Col span={12}>
            <Typography.Title level={4}>👷‍♂️ Operatori</Typography.Title>
            {operatori.map((op: any) => (
              <OperatoreTrascinabile key={op.user_id} operatore={op} />
            ))}
          </Col>
        </Row>
      </DndContext>
    </div>
  );
};

export default PaginaAssegnazioneCarichi;
