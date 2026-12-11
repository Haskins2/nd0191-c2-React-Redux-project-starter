import { fireEvent, screen } from '@testing-library/react';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import Login from './Login';

const loggedOut = () => makeState({ authedUser: null });

describe('Login', () => {
  it('shows the username field, password field and submit button', () => {
    renderWithProviders(<Login />, { preloadedState: loggedOut(), route: '/login' });

    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
  });

  it('shows an error and stays logged out when the password is wrong', () => {
    const { store } = renderWithProviders(<Login />, {
      preloadedState: loggedOut(),
      route: '/login',
    });

    fireEvent.change(screen.getByTestId('username'), { target: { value: 'sarahedo' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByTestId('login-submit'));

    expect(screen.getByRole('alert')).toHaveTextContent('Incorrect username or password');
    expect(store.getState().authedUser).toBeNull();
  });

  it('logs the user in with the right password', () => {
    const { store } = renderWithProviders(<Login />, {
      preloadedState: loggedOut(),
      route: '/login',
    });

    fireEvent.change(screen.getByTestId('username'), { target: { value: 'sarahedo' } });
    fireEvent.change(screen.getByTestId('password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('login-submit'));

    expect(store.getState().authedUser).toBe('sarahedo');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
