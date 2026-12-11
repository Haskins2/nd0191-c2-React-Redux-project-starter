import { questions, users } from '../testFixtures';
import { getUserAnswer, leaderboardRows, sortByNewest, votePercentage } from './helpers';

describe('helpers', () => {
  it('votePercentage rounds to a whole number and returns 0 when nobody has voted', () => {
    expect(votePercentage(2, 3)).toBe(67);
    expect(votePercentage(1, 3)).toBe(33);
    expect(votePercentage(0, 0)).toBe(0);
  });

  it("getUserAnswer reads the user's choice from the votes arrays", () => {
    expect(getUserAnswer(questions.q2, 'sarahedo')).toBe('optionTwo');
    expect(getUserAnswer(questions.q1, 'tylermcginnis')).toBe('optionOne');
    expect(getUserAnswer(questions.q3, 'sarahedo')).toBeNull();
  });

  it('sortByNewest orders question ids by timestamp, newest first', () => {
    expect(sortByNewest(questions)).toEqual(['q2', 'q3', 'q1']);
  });

  it('leaderboardRows sorts users by questions asked plus answered', () => {
    expect(leaderboardRows(users).map((r) => [r.id, r.asked, r.answered])).toEqual([
      ['sarahedo', 1, 2],
      ['tylermcginnis', 2, 1],
      ['zoshikanlu', 0, 0],
    ]);
  });
});
