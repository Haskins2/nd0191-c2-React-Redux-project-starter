import { useEffect } from 'react';
import { connect } from 'react-redux';
import { handleInitialData } from './actions/shared';
import Loading from './components/Loading';

function App({ dispatch, loading }) {
  useEffect(() => {
    dispatch(handleInitialData());
  }, [dispatch]);

  return <main className="container">{loading ? <Loading /> : <h1>Employee Polls</h1>}</main>;
}

const mapStateToProps = ({ loading }) => ({ loading });

export default connect(mapStateToProps)(App);
