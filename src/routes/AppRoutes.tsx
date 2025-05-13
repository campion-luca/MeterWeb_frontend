import { Route, Routes } from 'react-router-dom';
import LoginPage from '../features/auth/pages/LoginPage';
import Home from '../features/home/pages/Home';
import AppLayout from '../layout/AppLayout';
import DettagliCard from '../features/dettagli/pages/DettagliCard';
import ListaOperatori from '../features/operatori/pages/ListaOperatori';


const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />

    <Route element={<AppLayout />}>
      <Route path="/home" element={<Home />} />
      <Route path="/dettagli/:title" element={<DettagliCard />} />

      {/* 🔥 Pagine dedicate per ogni dettaglio specifico */}
      <Route path="/dettagli/operatori/lista-operatori" element={<ListaOperatori />} />
      {/* Altre pagine per ogni dettaglio specifico */}
    </Route>
  </Routes>
);

export default AppRoutes;
