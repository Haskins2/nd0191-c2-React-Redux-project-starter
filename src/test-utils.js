import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { setupStore } from './store';

// Renders a component with a real Redux store and an in-memory router.
export function renderWithProviders(ui, { preloadedState, route = '/' } = {}) {
  const store = setupStore(preloadedState);
  const result = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </Provider>,
  );
  return { store, ...result };
}
