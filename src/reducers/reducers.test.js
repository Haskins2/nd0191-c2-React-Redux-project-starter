import { addQuestion, answerQuestion } from '../actions/questions';
import { setAuthedUser, logoutUser } from '../actions/authedUser';
import { makeState } from '../testFixtures';
import rootReducer from './index';

describe('root reducer', () => {
  it('ANSWER_QUESTION records the vote on the question and the answer on the user', () => {
    const state = rootReducer(
      makeState({ authedUser: 'zoshikanlu' }),
      answerQuestion({ authedUser: 'zoshikanlu', qid: 'q3', answer: 'optionTwo' }),
    );

    expect(state.questions.q3.optionTwo.votes).toEqual(['zoshikanlu']);
    expect(state.questions.q3.optionOne.votes).toEqual([]);
    expect(state.users.zoshikanlu.answers).toEqual({ q3: 'optionTwo' });
  });

  it("ADD_QUESTION stores the question and adds it to the author's list", () => {
    const question = {
      id: 'q4',
      author: 'zoshikanlu',
      timestamp: 4000,
      optionOne: { text: 'a', votes: [] },
      optionTwo: { text: 'b', votes: [] },
    };
    const state = rootReducer(makeState(), addQuestion(question));

    expect(state.questions.q4).toEqual(question);
    expect(state.users.zoshikanlu.questions).toEqual(['q4']);
  });

  it('sets and clears the authed user', () => {
    let state = rootReducer(makeState({ authedUser: null }), setAuthedUser('tylermcginnis'));
    expect(state.authedUser).toBe('tylermcginnis');
    state = rootReducer(state, logoutUser());
    expect(state.authedUser).toBeNull();
  });
});
