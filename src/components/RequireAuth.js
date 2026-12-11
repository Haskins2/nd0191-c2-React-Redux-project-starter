import { connect } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router';

// Layout route: shows the page when someone is logged in, otherwise sends
// them to /login and remembers where they were going.
function RequireAuth({ authedUser }) {
  const location = useLocation();

  if (!authedUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}

const mapStateToProps = ({ authedUser }) => ({ authedUser });

export default connect(mapStateToProps)(RequireAuth);
