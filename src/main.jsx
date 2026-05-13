import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import REFQApp from './App';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <REFQApp />
    </React.StrictMode>
  );
}
