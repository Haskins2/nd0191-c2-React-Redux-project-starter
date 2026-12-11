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
      {/* Apply navigations straight away (not as transitions) so that on logout the
          route change and the Redux update render together. Otherwise RequireAuth
          sees the old page with no user and sends you back there after logging in. */}
      <BrowserRouter useTransitions={false}>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
