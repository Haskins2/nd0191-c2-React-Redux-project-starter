import { connect } from 'react-redux';
import { useParams } from 'react-router';
import { getUserAnswer } from '../utils/helpers';
import Avatar from './Avatar';
import NotFound from './NotFound';
import PollOptions from './PollOptions';
import PollResults from './PollResults';

function PollPage({ question, author, userAnswer }) {
  if (!question) return <NotFound />;

  return (
    <section className="card poll-page">
      <div className="poll-author">
        <Avatar user={author} size={96} />
        <p>Poll by {author.name}</p>
      </div>
      <h1>Would You Rather</h1>
      {userAnswer ? (
        <PollResults question={question} userAnswer={userAnswer} />
      ) : (
        <PollOptions question={question} />
      )}
    </section>
  );
}

const mapStateToProps = ({ authedUser, questions, users }, { id }) => {
  const question = Object.hasOwn(questions, id) ? questions[id] : null;
  return {
    question,
    author: question ? users[question.author] : null,
    userAnswer: getUserAnswer(question, authedUser),
  };
};

const ConnectedPollPage = connect(mapStateToProps)(PollPage);

// Reads the id from the URL and passes it to the connected component.
export default function PollPageRoute() {
  const { question_id } = useParams();
  return <ConnectedPollPage id={question_id} />;
}
