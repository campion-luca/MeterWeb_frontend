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


const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />

    <Route element={<AppLayout />}>
      <Route path="/home" element={<Home />} />
      <Route path="/dettagli/:title" element={<DettagliCard />} />
      <Route path="/operatori/crea" element={<CreaOperatorePage />} />
      <Route path="/operatori/modifica/:id" element={<ModificaOperatorePage />} />

      {/* 🔥 Pagine dedicate per ogni dettaglio specifico */}
      <Route path="/dettagli/operatori/lista-operatori" element={<ListaOperatori />} />
      <Route path='/dettagli/configurazione-generale/aziende' element={<CompanyPage />}/>
      <Route path='/configurazione-generale/crea' element={<CreaAziendaPage />}/>
      <Route path="/configurazione-generale/modifica/:id" element={<ModificaAziendaPage />} />

      <Route path='/dettagli/operatori/contratti' element={<ContrattiPage />}/>
      <Route path='/contratti/crea' element={<CreaContrattoPage/>}/>
      <Route path='/contratti/modifica/:id' element={<ModificaContrattiPage />}/>

      {/* Altre pagine per ogni dettaglio specifico */}
    </Route>
  </Routes>
);

export default AppRoutes;
