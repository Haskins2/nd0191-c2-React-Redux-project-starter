import { saveQuestion, saveQuestionAnswer } from '../utils/api';
import { ADD_QUESTION, ANSWER_QUESTION, RECEIVE_QUESTIONS } from './actionTypes';

export function receiveQuestions(questions) {
  return { type: RECEIVE_QUESTIONS, questions };
}

export function addQuestion(question) {
  return { type: ADD_QUESTION, question };
}

export function answerQuestion({ authedUser, qid, answer }) {
  return { type: ANSWER_QUESTION, authedUser, qid, answer };
}

export function handleAddQuestion(optionOneText, optionTwoText) {
  return (dispatch, getState) => {
    const { authedUser } = getState();
    return saveQuestion({ optionOneText, optionTwoText, author: authedUser }).then((question) =>
      dispatch(addQuestion(question)),
    );
  };
}

export function handleAnswerQuestion(qid, answer) {
  return (dispatch, getState) => {
    const { authedUser } = getState();
    const info = { authedUser, qid, answer };
    return saveQuestionAnswer(info).then(() => dispatch(answerQuestion(info)));
  };
}
