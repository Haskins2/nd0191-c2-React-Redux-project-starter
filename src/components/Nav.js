import { connect } from 'react-redux';
import { NavLink, useNavigate } from 'react-router';
import { logoutUser } from '../actions/authedUser';
import Avatar from './Avatar';

function Nav({ dispatch, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
    dispatch(logoutUser());
  };

  return (
    <header className="nav">
      <nav aria-label="Main">
        <span className="brand">Employee Polls</span>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/add">New poll</NavLink>
        <NavLink to="/leaderboard">Leaderboard</NavLink>
      </nav>
      {user && (
        <div className="nav-user">
          <Avatar user={user} size={32} />
          <span data-testid="nav-username">{user.name}</span>
          <button type="button" className="button secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

const mapStateToProps = ({ authedUser, users }) => ({
  user: authedUser ? users[authedUser] : null,
});

export default connect(mapStateToProps)(Nav);
