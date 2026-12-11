import { getInitialData } from '../utils/api';
import { SET_LOADING } from './actionTypes';
import { receiveQuestions } from './questions';
import { receiveUsers } from './users';

export function setLoading(loading) {
  return { type: SET_LOADING, loading };
}

export function handleInitialData() {
  return (dispatch) => {
    dispatch(setLoading(true));
    return getInitialData().then(({ users, questions }) => {
      dispatch(receiveUsers(users));
      dispatch(receiveQuestions(questions));
      dispatch(setLoading(false));
    });
  };
}
