import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import App from './App.js';
import './index.css';
import logger from './middleware/logger.js';
import { setupStore } from './store.js';

const store = setupStore(undefined, import.meta.env.DEV ? [logger] : []);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
