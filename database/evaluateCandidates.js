import mysql from 'mysql2';

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Root123@',
  database: 'recycling_manager'
});

connection.query('SELECT id FROM candidates', (err, candidates) => {
  if (err) {
    console.error(err);
    return;
  }

  candidates.forEach(candidate => {
    const crisis = Math.floor(Math.random() * 10) + 1;
    const sustainability = Math.floor(Math.random() * 10) + 1;
    const team = Math.floor(Math.random() * 10) + 1;

    connection.query(
      `INSERT INTO evaluation 
       (candidate_id, crisis_management, sustainability, team_motivation) 
       VALUES (?, ?, ?, ?)`,
      [candidate.id, crisis, sustainability, team]
    );
  });

  console.log("Mock AI evaluations completed");
  connection.end();
});
