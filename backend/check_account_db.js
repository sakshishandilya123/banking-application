const mysql = require('mysql2/promise');

(async ()=>{
  const pool = mysql.createPool({ host: 'localhost', user: 'root', password: 'Sandeepreddy@123', database: 'banking_simulator' });
  const conn = await pool.getConnection();
  try {
    const [rows] = await conn.execute('SELECT account_number, email, balance FROM accounts WHERE account_number IN (?,?)', ['406254070983','206597474956']);
    console.log('Found rows:', rows);
  } catch (err) {
    console.error('Error querying db:', err.message);
  } finally {
    conn.release(); process.exit(0);
  }
})();
