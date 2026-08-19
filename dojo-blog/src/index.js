import React from 'react';
// 1. Change your import source to 'react-dom/client'
import { createRoot } from 'react-dom/client'; 
import App from './App';

// 2. Target your root element
const container = document.getElementById('root');

// 3. Create a root node managed by React
const root = createRoot(container);

// 4. Render your application component onto the root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
