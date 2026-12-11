import { fireEvent, screen, within } from '@testing-library/react';
import { makeState } from '../testFixtures';
import { renderWithProviders } from '../test-utils';
import Dashboard from './Dashboard';

describe('Dashboard', () => {
  it('shows unanswered polls by default and switches to answered polls, newest first', () => {
    renderWithProviders(<Dashboard />, { preloadedState: makeState() });

    expect(screen.getByRole('heading', { name: 'Welcome, Sarah Edo' })).toBeInTheDocument();
    let items = within(screen.getByTestId('poll-list')).getAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent('ship weekly');

    fireEvent.click(screen.getByRole('tab', { name: /Answered/ }));

    items = within(screen.getByTestId('poll-list')).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('meet on Mondays'); // q2, timestamp 3000
    expect(items[1]).toHaveTextContent('use tabs'); // q1, timestamp 1000
  });
});
