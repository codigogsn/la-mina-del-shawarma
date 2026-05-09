import React from 'react';
import ReactDOM from 'react-dom/client';
import Site from './Site.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="app-shell">
      <Site />
    </div>
  </React.StrictMode>
);
