import { render, screen } from '@testing-library/react';
import PollResults from './PollResults';

const question = {
  id: 'xj352vofupe1dqz9emx13r',
  author: 'mtsamis',
  timestamp: 1493579767190,
  optionOne: {
    votes: ['mtsamis', 'zoshikanlu'],
    text: 'deploy to production once every two weeks',
  },
  optionTwo: { votes: ['tylermcginnis'], text: 'deploy to production once every month' },
};

describe('PollResults', () => {
  it('shows vote counts, percentages and marks the option the user chose', () => {
    render(<PollResults question={question} userAnswer="optionTwo" />);

    const one = screen.getByTestId('result-optionOne');
    const two = screen.getByTestId('result-optionTwo');

    expect(one).toHaveTextContent('2 of 3 votes · 67%');
    expect(two).toHaveTextContent('1 of 3 votes · 33%');
    expect(two).toHaveTextContent('Your vote');
    expect(one).not.toHaveTextContent('Your vote');
    expect(two).toHaveClass('chosen');
  });
});
