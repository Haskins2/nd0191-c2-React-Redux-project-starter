import { _saveQuestion, _saveQuestionAnswer } from './_DATA';

describe('_saveQuestion', () => {
  it('returns the saved question with all fields populated when given valid data', async () => {
    const question = {
      optionOneText: 'Write tests first',
      optionTwoText: 'Write tests last',
      author: 'sarahedo',
    };

    const saved = await _saveQuestion(question);

    expect(saved).toEqual({
      id: expect.any(String),
      timestamp: expect.any(Number),
      author: 'sarahedo',
      optionOne: { text: 'Write tests first', votes: [] },
      optionTwo: { text: 'Write tests last', votes: [] },
    });
  });

  it('rejects with an error message when a field is missing', async () => {
    await expect(
      _saveQuestion({ optionOneText: 'Only one option', author: 'sarahedo' }),
    ).rejects.toEqual('Please provide optionOneText, optionTwoText, and author');
  });
});

describe('_saveQuestionAnswer', () => {
  it('resolves to true when given valid data', async () => {
    await expect(
      _saveQuestionAnswer({
        authedUser: 'zoshikanlu',
        qid: '8xf0y6ziyjabvozdd253nd',
        answer: 'optionTwo',
      }),
    ).resolves.toBe(true);
  });

  it('rejects with an error message when a field is missing', async () => {
    await expect(
      _saveQuestionAnswer({ authedUser: 'zoshikanlu', qid: '8xf0y6ziyjabvozdd253nd' }),
    ).rejects.toEqual('Please provide authedUser, qid, and answer');
  });
});
