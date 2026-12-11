import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import Login from './Login';
import RequireAuth from './RequireAuth';

function TestRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route path="/leaderboard" element={<h1>Secret leaderboard</h1>} />
      </Route>
    </Routes>
  );
}

describe('RequireAuth', () => {
  it('asks a logged-out user to log in, then shows the page they asked for', () => {
    renderWithProviders(<TestRoutes />, {
      preloadedState: makeState({ authedUser: null }),
      route: '/leaderboard',
    });

    expect(screen.queryByText('Secret leaderboard')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument();

    fireEvent.change(screen.getByTestId('username'), { target: { value: 'tylermcginnis' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'abc321' } });
    fireEvent.click(screen.getByTestId('login-submit'));

    expect(screen.getByText('Secret leaderboard')).toBeInTheDocument();
  });
});
