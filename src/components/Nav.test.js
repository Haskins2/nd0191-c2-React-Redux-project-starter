import { fireEvent, screen } from '@testing-library/react';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import Nav from './Nav';

describe('Nav', () => {
  it('shows the Home, New poll and Leaderboard links and the signed-in user', () => {
    renderWithProviders(<Nav />, { preloadedState: makeState() });

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'New poll' })).toHaveAttribute('href', '/add');
    expect(screen.getByRole('link', { name: 'Leaderboard' })).toHaveAttribute(
      'href',
      '/leaderboard',
    );
    expect(screen.getByTestId('nav-username')).toHaveTextContent('Sarah Edo');
  });

  it('logs the user out when Logout is clicked', () => {
    const { store } = renderWithProviders(<Nav />, { preloadedState: makeState() });

    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(store.getState().authedUser).toBeNull();
    expect(screen.queryByRole('button', { name: 'Logout' })).not.toBeInTheDocument();
  });
});
