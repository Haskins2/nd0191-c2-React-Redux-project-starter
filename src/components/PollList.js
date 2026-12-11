import PollCard from './PollCard';

export default function PollList({ ids, emptyMessage }) {
  if (ids.length === 0) {
    return <p className="muted empty">{emptyMessage}</p>;
  }
  return (
    <ul className="poll-list" data-testid="poll-list">
      {ids.map((id) => (
        <PollCard key={id} id={id} />
      ))}
    </ul>
  );
}
