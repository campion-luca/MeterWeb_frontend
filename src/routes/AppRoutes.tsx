import { Route, Routes } from 'react-router-dom';
import LoginPage from '../features/auth/pages/LoginPage';
import Home from '../features/home/pages/Home';
import AppLayout from '../layout/AppLayout';
import DettagliCard from '../features/dettagli/pages/DettagliCard';
import ListaOperatori from '../features/operatori/pages/ListaOperatori';
import CreaOperatorePage from '../features/operatori/pages/CreaOperatorePage';
import ModificaOperatorePage from '../features/operatori/pages/ModificaOperatorePage';
import CompanyPage from '../features/configGenerale/pages/CompanyPage';
import CreaAziendaPage from '../features/configGenerale/pages/CreaAziendaPage';
import ModificaAziendaPage from '../features/configGenerale/pages/ModificaAziendaPage';
import ContrattiPage from '../features/contratti/pages/ContrattiPage';
import CreaContrattoPage from '../features/contratti/pages/CreaContrattoPage';
import ModificaContrattiPage from '../features/contratti/pages/ModificaContrattiPage';
import RuoliPage from '../features/ruoli/pages/RuoliPage';
import ListaEntiPage from '../features/enti/pages/ListaEntiPage';
import CreaEntePage from '../features/enti/pages/CreaEntePage';
import ModificaEntePage from '../features/enti/pages/ModificaEntePage';
import Associazione from '../features/operatoriCommesse/pages/Associazione'
import TeleletturePage from '../features/visite/teleletture/pages/TeleletturePage'
import ListaLavorazioniPage from '../features/lavorazioni/pages/ListaLavorazioniPage';
import StatoAvanzamentoCarichiPage from '../features/carichi/statoAvanzamento/pages/StatoAvanzamentoCarichiPage';
import PaginaAssegnazioneCarichi from '../features/carichi/assegnazioneCarichi/pages/PaginaAssegnazioneCarichi';


const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />

    <Route element={<AppLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/dettagli/:title" element={<DettagliCard />} />
      <Route path="/operatori/crea" element={<CreaOperatorePage />} />
      <Route path="/operatori/modifica/:id" element={<ModificaOperatorePage />} />

      {/* Pagine dedicate per ogni dettaglio specifico */}
      <Route path="/dettagli/operatori/lista-operatori" element={<ListaOperatori />} />
      <Route path='/dettagli/configurazione-generale/aziende' element={<CompanyPage />}/>
      <Route path='/configurazione-generale/crea' element={<CreaAziendaPage />}/>
      <Route path="/configurazione-generale/modifica/:id" element={<ModificaAziendaPage />} />

      <Route path='/dettagli/operatori/contratti' element={<ContrattiPage />}/>
      <Route path='/contratti/crea' element={<CreaContrattoPage/>}/>
      <Route path='/contratti/modifica/:id' element={<ModificaContrattiPage />}/>

      <Route path='/dettagli/operatori/ruoli' element={<RuoliPage />}/>
      <Route path='/dettagli/configurazione-generale/enti' element={<ListaEntiPage />}/>
      <Route path='enti/crea' element={<CreaEntePage />}/>
      <Route path='enti/modifica/:id' element={<ModificaEntePage />}/>

      <Route path='/dettagli/operatori/associazione' element={<Associazione />}/>
      <Route path='/dettagli/visite/teleletture' element={<TeleletturePage />}/>
      <Route path='/dettagli/lavorazioni/lista' element={<ListaLavorazioniPage />}/>
      <Route path='/dettagli/carichi/statoavanzamento' element={<StatoAvanzamentoCarichiPage/>}/>
      <Route path='/dettagli/carichi/assegnazioneC' element={<PaginaAssegnazioneCarichi/>}/>
      {/* Altre pagine per ogni dettaglio specifico */}
    </Route>
  </Routes>
);

export default AppRoutes;
