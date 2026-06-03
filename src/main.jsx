import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import ErrorBoundary from './utils/ErrorBoundary';
import { initAnalytics, enableAnalytics } from './utils/analytics';

if (typeof window !== 'undefined' && localStorage.getItem('cookie-consent') === 'accepted') {
  enableAnalytics();
} else {
  initAnalytics();
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  </StrictMode>,
);
