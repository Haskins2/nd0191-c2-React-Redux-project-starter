// Which option did this user pick? Read from the votes arrays so the
// marked option always agrees with the vote counts shown.
export function getUserAnswer(question, uid) {
  if (!question || !uid) return null;
  if (question.optionOne.votes.includes(uid)) return 'optionOne';
  if (question.optionTwo.votes.includes(uid)) return 'optionTwo';
  return null;
}

export function sortByNewest(questions) {
  return Object.values(questions)
    .sort((a, b) => b.timestamp - a.timestamp)
    .map((q) => q.id);
}

export function votePercentage(votes, total) {
  if (!total) return 0;
  return Math.round((votes / total) * 100);
}

export function leaderboardRows(users) {
  return Object.values(users)
    .map((user) => ({
      id: user.id,
      name: user.name,
      avatarURL: user.avatarURL,
      asked: user.questions.length,
      answered: Object.keys(user.answers).length,
    }))
    .sort((a, b) => b.asked + b.answered - (a.asked + a.answered) || a.name.localeCompare(b.name));
}

export function formatDate(timestamp) {
  const d = new Date(timestamp);
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `${time} | ${d.toLocaleDateString('en-US')}`;
}
