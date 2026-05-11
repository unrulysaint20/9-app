/**
 * main.jsx
 *
 * React entry point — mounts the App into the #root div defined in index.html.
 * Global CSS is imported here so it applies before any component renders.
 */

import React    from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

// Global styles — reset, animations, utility classes, safe-area variables
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
