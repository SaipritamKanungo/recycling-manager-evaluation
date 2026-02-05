import mysql from 'mysql2';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Root123@',
    database: 'recycling_manager'
});

const query = 'SELECT candidate_id, (crisis_management + sustainability + team_motivation) AS total_score FROM evaluation';

connection.query(query, (err, results) => {
    if (err) {
        console.error(err);
        return;
    }
    results.sort((a, b) => b.total_score - a.total_score);
    
    connection.query('TRUNCATE TABLE rankings');

    results.forEach((row, index) => {
        connection.query('INSERT INTO rankings (candidate_id, total_score, rank_position) VALUES (?, ?, ?)',
            [row.candidate_id, row.total_score, index + 1]
        );
    });
    console.log("Candidate rankings has been generated successfully");
    connection.end();

});
                