import { useState } from 'react';
import { connect } from 'react-redux';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { handleLogin } from '../actions/authedUser';

const DEMO_ACCOUNTS = [
  ['sarahedo', 'password123'],
  ['tylermcginnis', 'abc321'],
  ['mtsamis', 'xyz123'],
  ['zoshikanlu', 'pass246'],
];

function Login({ dispatch, authedUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/';

  if (authedUser) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = dispatch(handleLogin(username, password));
    if (ok) {
      navigate(from, { replace: true });
    } else {
      setError('Incorrect username or password');
    }
  };

  return (
    <section className="card login">
      <h1>Log in</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          data-testid="username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          data-testid="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && (
          <p className="error" role="alert" data-testid="login-error">
            {error}
          </p>
        )}
        <button type="submit" className="button" data-testid="login-submit">
          Log in
        </button>
      </form>
      <details className="demo-accounts">
        <summary>Demo accounts</summary>
        <ul>
          {DEMO_ACCOUNTS.map(([user, pw]) => (
            <li key={user}>
              <code>{user}</code> / <code>{pw}</code>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

const mapStateToProps = ({ authedUser }) => ({ authedUser });

export default connect(mapStateToProps)(Login);
