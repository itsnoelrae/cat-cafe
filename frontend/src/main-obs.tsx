import React from 'react';
import ReactDOM from 'react-dom/client';
import { ObsOverlay } from './views/ObsOverlay';

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ObsOverlay />
    </React.StrictMode>
  );
}