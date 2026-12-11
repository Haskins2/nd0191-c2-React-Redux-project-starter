import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import * as api from '../utils/api';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import PollPage from './PollPage';

function renderPoll(id, state = makeState()) {
  return renderWithProviders(
    <Routes>
      <Route path="/questions/:question_id" element={<PollPage />} />
    </Routes>,
    { preloadedState: state, route: `/questions/${id}` },
  );
}

describe('PollPage', () => {
  afterEach(() => jest.restoreAllMocks());

  it('shows a 404 page for a poll that does not exist', () => {
    renderPoll('does-not-exist');
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  });

  it('records a vote and then shows the results', async () => {
    jest.spyOn(api, 'saveQuestionAnswer').mockResolvedValue(true);
    const { store } = renderPoll('q3');

    fireEvent.click(screen.getByRole('button', { name: 'ship monthly' }));

    expect(await screen.findByText('Your vote')).toBeInTheDocument();
    expect(api.saveQuestionAnswer).toHaveBeenCalledWith({
      authedUser: 'sarahedo',
      qid: 'q3',
      answer: 'optionTwo',
    });
    expect(store.getState().users.sarahedo.answers.q3).toBe('optionTwo');
    expect(screen.getByTestId('result-optionTwo')).toHaveTextContent('1 of 1 vote · 100%');
  });
});
