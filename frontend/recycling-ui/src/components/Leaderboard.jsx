import { Table, Title, Paper } from '@mantine/core';

export default function Leaderboard({ data }) {
  return (
    <Paper shadow="md" p="lg" radius="md">
      <Title order={2} mb="md">Top Candidates</Title>

      <Table striped highlightOnHover withTableBorder>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Total Score</th>
          </tr>
        </thead>
        <tbody>
          {data.map(candidate => (
            <tr key={candidate.id}>
              <td>{candidate.rank}</td>
              <td>{candidate.name}</td>
              <td>{candidate.total}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Paper>
  );
}
