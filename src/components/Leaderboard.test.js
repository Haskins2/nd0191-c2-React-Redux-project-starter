import { screen, within } from '@testing-library/react';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import Leaderboard from './Leaderboard';

describe('Leaderboard', () => {
  it('matches the snapshot', () => {
    const { asFragment } = renderWithProviders(<Leaderboard />, { preloadedState: makeState() });
    expect(asFragment()).toMatchSnapshot();
  });

  it('shows each user with their asked and answered counts in ranked order', () => {
    renderWithProviders(<Leaderboard />, { preloadedState: makeState() });

    const rows = screen.getAllByTestId('leaderboard-row').map((row) =>
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    );

    expect(rows).toEqual([
      ['1', 'Sarah Edo', '1', '2'],
      ['2', 'Tyler McGinnis', '2', '1'],
      ['3', 'Zenobia Oshikanlu', '0', '0'],
    ]);
    expect(screen.getByRole('img', { name: 'Sarah Edo' })).toHaveAttribute(
      'src',
      '/avatars/sarahedo.svg',
    );
  });
});
