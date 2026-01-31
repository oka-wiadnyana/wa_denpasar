const mysql = require('mysql2/promise');
// const path = require('path');
// require('dotenv').config({ path: path.join(__dirname, '../.env') });

console.log(process.env.DB_HOST);
const pool = mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
        dateStrings: true,
        timezone: '+08:00'
    });
module.exports = pool;