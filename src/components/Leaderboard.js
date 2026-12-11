import { connect } from 'react-redux';
import { leaderboardRows } from '../utils/helpers';
import Avatar from './Avatar';

function Leaderboard({ rows }) {
  return (
    <section className="card">
      <h1>Leaderboard</h1>
      <table className="leaderboard">
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">User</th>
            <th scope="col">Asked</th>
            <th scope="col">Answered</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id} data-testid="leaderboard-row">
              <td>{index + 1}</td>
              <td>
                <div className="leaderboard-user">
                  <Avatar user={row} size={36} />
                  <span>{row.name}</span>
                </div>
              </td>
              <td>{row.asked}</td>
              <td>{row.answered}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const mapStateToProps = ({ users }) => ({ rows: leaderboardRows(users) });

export default connect(mapStateToProps)(Leaderboard);
