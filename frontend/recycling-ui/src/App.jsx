import Leaderboard from './components/Leaderboard';
import CandidateCard from './components/CandidateCard';
import candidates from './data/mockData';

export default function App() {
  return (
    <div style={{ padding: 30 }}>
      <Leaderboard data={candidates} />
      
      {candidates.map(c => (
        <CandidateCard key={c.id} candidate={c} />
      ))}
    </div>
  );
}