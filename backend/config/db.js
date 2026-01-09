const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // your MySQL password
  database: 'role_based_auth_demo',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;