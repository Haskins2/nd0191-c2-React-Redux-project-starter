import { connect } from 'react-redux';
import { Link } from 'react-router';
import { formatDate } from '../utils/helpers';
import Avatar from './Avatar';

function PollCard({ question, author }) {
  return (
    <li>
      <Link className="poll-card" to={`/questions/${question.id}`}>
        <Avatar user={author} size={48} />
        <div>
          <p className="poll-card-author">
            {author.name} <span className="muted">asked</span>
          </p>
          <p className="poll-card-text">
            Would you rather {question.optionOne.text} or {question.optionTwo.text}?
          </p>
          <time className="muted" dateTime={new Date(question.timestamp).toISOString()}>
            {formatDate(question.timestamp)}
          </time>
        </div>
        <span className="poll-card-cta" aria-hidden="true">
          Show →
        </span>
      </Link>
    </li>
  );
}

const mapStateToProps = ({ questions, users }, { id }) => {
  const question = questions[id];
  return { question, author: users[question.author] };
};

export default connect(mapStateToProps)(PollCard);
