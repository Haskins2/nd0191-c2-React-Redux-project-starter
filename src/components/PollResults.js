import { votePercentage } from '../utils/helpers';

export default function PollResults({ question, userAnswer }) {
  const total = question.optionOne.votes.length + question.optionTwo.votes.length;

  return (
    <div className="options">
      {['optionOne', 'optionTwo'].map((option) => {
        const votes = question[option].votes.length;
        const percent = votePercentage(votes, total);
        const chosen = option === userAnswer;
        return (
          <div
            key={option}
            className={chosen ? 'result chosen' : 'result'}
            data-testid={`result-${option}`}
          >
            <p className="result-text">
              {question[option].text}
              {chosen && <span className="badge">Your vote</span>}
            </p>
            <div
              className="bar"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${question[option].text}: ${percent}%`}
            >
              <div className="bar-fill" style={{ width: `${percent}%` }} />
            </div>
            <p className="muted">
              {votes} of {total} {total === 1 ? 'vote' : 'votes'} · {percent}%
            </p>
          </div>
        );
      })}
    </div>
  );
}
