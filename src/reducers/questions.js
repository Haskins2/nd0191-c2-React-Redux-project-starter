import { ADD_QUESTION, ANSWER_QUESTION, RECEIVE_QUESTIONS } from '../actions/actionTypes';

export default function questions(state = {}, action) {
  switch (action.type) {
    case RECEIVE_QUESTIONS:
      return { ...state, ...action.questions };
    case ADD_QUESTION:
      return { ...state, [action.question.id]: action.question };
    case ANSWER_QUESTION: {
      const { authedUser, qid, answer } = action;
      const question = state[qid];
      return {
        ...state,
        [qid]: {
          ...question,
          [answer]: { ...question[answer], votes: question[answer].votes.concat(authedUser) },
        },
      };
    }
    default:
      return state;
  }
}
