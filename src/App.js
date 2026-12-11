import { useEffect } from 'react';
import { connect } from 'react-redux';
import { Route, Routes } from 'react-router';
import { handleInitialData } from './actions/shared';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import Loading from './components/Loading';
import Login from './components/Login';
import Nav from './components/Nav';
import NewPoll from './components/NewPoll';
import NotFound from './components/NotFound';
import PollPage from './components/PollPage';
import RequireAuth from './components/RequireAuth';

function App({ dispatch, loading }) {
  useEffect(() => {
    dispatch(handleInitialData());
  }, [dispatch]);

  return (
    <>
      <Nav />
      <main className="container">
        {loading ? (
          <Loading />
        ) : (
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<RequireAuth />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/questions/:question_id" element={<PollPage />} />
              <Route path="/add" element={<NewPoll />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        )}
      </main>
    </>
  );
}

const mapStateToProps = ({ loading }) => ({ loading });

export default connect(mapStateToProps)(App);
