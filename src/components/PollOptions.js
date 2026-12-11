import { useState } from 'react';
import { connect } from 'react-redux';
import { handleAnswerQuestion } from '../actions/questions';

function PollOptions({ dispatch, question }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const vote = (answer) => {
    setSaving(true);
    setError('');
    dispatch(handleAnswerQuestion(question.id, answer)).catch(() => {
      setError('Your vote could not be saved. Please try again.');
      setSaving(false);
    });
  };

  return (
    <div className="options">
      {['optionOne', 'optionTwo'].map((option) => (
        <button
          key={option}
          type="button"
          className="option-button"
          disabled={saving}
          onClick={() => vote(option)}
        >
          {question[option].text}
        </button>
      ))}
      {saving && <p className="muted">Saving your vote…</p>}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default connect()(PollOptions);
