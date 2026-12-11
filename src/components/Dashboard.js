import { useState } from 'react';
import { connect } from 'react-redux';
import { getUserAnswer, sortByNewest } from '../utils/helpers';
import PollList from './PollList';

function Dashboard({ userName, unansweredIds, answeredIds }) {
  const [tab, setTab] = useState('unanswered');
  const showUnanswered = tab === 'unanswered';

  return (
    <section>
      <h1>Welcome, {userName}</h1>
      <div className="tabs" role="tablist" aria-label="Poll categories">
        <button
          type="button"
          role="tab"
          aria-selected={showUnanswered}
          className={showUnanswered ? 'tab active' : 'tab'}
          onClick={() => setTab('unanswered')}
        >
          Unanswered ({unansweredIds.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!showUnanswered}
          className={!showUnanswered ? 'tab active' : 'tab'}
          onClick={() => setTab('answered')}
        >
          Answered ({answeredIds.length})
        </button>
      </div>
      <div role="tabpanel">
        {showUnanswered ? (
          <PollList ids={unansweredIds} emptyMessage="You've answered every poll. Nice work!" />
        ) : (
          <PollList ids={answeredIds} emptyMessage="You haven't answered any polls yet." />
        )}
      </div>
    </section>
  );
}

const mapStateToProps = ({ authedUser, users, questions }) => {
  const ids = sortByNewest(questions);
  return {
    userName: users[authedUser].name,
    unansweredIds: ids.filter((id) => !getUserAnswer(questions[id], authedUser)),
    answeredIds: ids.filter((id) => getUserAnswer(questions[id], authedUser)),
  };
};

export default connect(mapStateToProps)(Dashboard);
