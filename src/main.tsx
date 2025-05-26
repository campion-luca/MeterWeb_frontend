import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './providers/ThemeProvider.tsx';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import './i18n';
import { ConfigProvider, App as AntdApp } from 'antd'; // <-- importa `App` di AntD
import itIT from 'antd/locale/it_IT';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider locale={itIT} theme={{ inherit: true }}>
      <AntdApp> {/* <-- qui serve per gestire correttamente i message */}
        <ThemeProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ThemeProvider>
      </AntdApp>
    </ConfigProvider>
  </StrictMode>,
);
