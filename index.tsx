
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './index.css';



import ErrorBoundary from './src/components/ErrorBoundary';
import { LoadingProvider } from './context/LoadingContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <LoadingProvider>
    
    <App />
    
    </LoadingProvider>
    </ErrorBoundary>

  </React.StrictMode>
);
