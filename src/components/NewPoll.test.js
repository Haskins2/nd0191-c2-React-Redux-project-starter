import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import * as api from '../utils/api';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import NewPoll from './NewPoll';

function renderNewPoll() {
  return renderWithProviders(
    <Routes>
      <Route path="/add" element={<NewPoll />} />
      <Route path="/" element={<h1>Home page</h1>} />
    </Routes>,
    { preloadedState: makeState(), route: '/add' },
  );
}

describe('NewPoll', () => {
  afterEach(() => jest.restoreAllMocks());

  it('only enables Submit once both options have text', () => {
    renderNewPoll();
    const submit = screen.getByTestId('new-poll-submit');

    expect(submit).toBeDisabled();
    fireEvent.change(screen.getByTestId('option-one'), { target: { value: 'tea' } });
    expect(submit).toBeDisabled();
    fireEvent.change(screen.getByTestId('option-two'), { target: { value: '   ' } });
    expect(submit).toBeDisabled();
    fireEvent.change(screen.getByTestId('option-two'), { target: { value: 'coffee' } });
    expect(submit).toBeEnabled();
  });

  it('saves the poll and returns to the home page', async () => {
    const saved = {
      id: 'new1',
      author: 'sarahedo',
      timestamp: 5000,
      optionOne: { text: 'tea', votes: [] },
      optionTwo: { text: 'coffee', votes: [] },
    };
    jest.spyOn(api, 'saveQuestion').mockResolvedValue(saved);
    const { store } = renderNewPoll();

    fireEvent.change(screen.getByTestId('option-one'), { target: { value: 'tea' } });
    fireEvent.change(screen.getByTestId('option-two'), { target: { value: 'coffee' } });
    fireEvent.click(screen.getByTestId('new-poll-submit'));

    expect(await screen.findByRole('heading', { name: 'Home page' })).toBeInTheDocument();
    expect(api.saveQuestion).toHaveBeenCalledWith({
      optionOneText: 'tea',
      optionTwoText: 'coffee',
      author: 'sarahedo',
    });
    expect(store.getState().questions.new1).toEqual(saved);
    expect(store.getState().users.sarahedo.questions).toContain('new1');
  });
});
