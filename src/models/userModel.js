const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // your MySQL password if set
    database: 'SafeVault'
});

function getUserFromDatabase(username) {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM Users WHERE username = ?';
        connection.query(query, [username], (err, results) => {
            if (err) reject(err);
            resolve(results[0]);
        });
    });
}

module.exports = { getUserFromDatabase };
