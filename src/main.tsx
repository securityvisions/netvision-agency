import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { SensoryUIProvider } from './lib/sensory-ui';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SensoryUIProvider
      config={{
        enabled: true,
        theme: 'crisp',
        volume: 0.22,
        reducedMotion: 'inherit',
      }}
    >
      <App />
    </SensoryUIProvider>
  </React.StrictMode>
);
