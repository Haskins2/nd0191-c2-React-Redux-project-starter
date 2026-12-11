import { useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router';
import { handleAddQuestion } from '../actions/questions';

function NewPoll({ dispatch }) {
  const [optionOne, setOptionOne] = useState('');
  const [optionTwo, setOptionTwo] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const canSubmit = optionOne.trim() !== '' && optionTwo.trim() !== '' && !saving;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError('');
    try {
      await dispatch(handleAddQuestion(optionOne.trim(), optionTwo.trim()));
      navigate('/');
    } catch {
      setError('Your poll could not be saved. Please try again.');
      setSaving(false);
    }
  };

  return (
    <section className="card new-poll">
      <h1>Would You Rather</h1>
      <p className="muted">Create your own poll</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="optionOne">First option</label>
        <input
          id="optionOne"
          data-testid="option-one"
          placeholder="Option one"
          value={optionOne}
          onChange={(e) => setOptionOne(e.target.value)}
        />
        <label htmlFor="optionTwo">Second option</label>
        <input
          id="optionTwo"
          data-testid="option-two"
          placeholder="Option two"
          value={optionTwo}
          onChange={(e) => setOptionTwo(e.target.value)}
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="button"
          disabled={!canSubmit}
          data-testid="new-poll-submit"
        >
          {saving ? 'Saving…' : 'Submit'}
        </button>
      </form>
    </section>
  );
}

export default connect()(NewPoll);
