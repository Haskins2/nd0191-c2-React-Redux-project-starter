import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

// configureStore adds redux-thunk and the Redux DevTools for us.
// main.js passes the logger in development; tests pass nothing.
export function setupStore(preloadedState, extraMiddleware = []) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(extraMiddleware),
  });
}
