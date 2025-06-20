import { useEffect, useState } from 'react';
import {
  ottieniLavorazioni,
  ottieniCarichiPerLavorazione,
} from '../api/carichiApi';
import { getOperators as ottieniOperatori } from '../../../operatori/api/operatorsApi';

export const useAssegnazioneCarichi = () => {
  const [lavorazioni, setLavorazioni] = useState<any[]>([]);
  const [lavorazioneSelezionata, setLavorazioneSelezionata] = useState<string | null>(null);
  const [carichi, setCarichi] = useState<any[]>([]);
  const [operatori, setOperatori] = useState<any[]>([]);

  useEffect(() => {
    ottieniLavorazioni().then(setLavorazioni);
    ottieniOperatori().then(setOperatori);
  }, []);

  useEffect(() => {
    if (lavorazioneSelezionata) {
      ottieniCarichiPerLavorazione(lavorazioneSelezionata).then(setCarichi);
    } else {
      setCarichi([]);
    }
  }, [lavorazioneSelezionata]);

  return {
    lavorazioni,
    lavorazioneSelezionata,
    setLavorazioneSelezionata,
    carichi,
    operatori,
  };
};
