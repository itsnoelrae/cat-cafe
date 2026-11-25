import React from 'react';
import ReactDOM from 'react-dom/client';
import { ObsView } from './obs-view';

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ObsView />
    </React.StrictMode>
  );
}