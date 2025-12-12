const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

(async () => {
  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Sandeepreddy@123',
    database: 'banking_simulator'
  });

  const conn = await pool.getConnection();
  try {
    const password = 'password123';
    const hash = await bcrypt.hash(password, 10);

    const accounts = [];
    for (let i = 0; i < 2; i++) {
      const accountNum = Math.floor(100000000000 + Math.random() * 900000000000).toString();
      const email = `test_${Date.now()}_${i}@example.com`;
      const phone = '98' + Math.floor(10000000 + Math.random() * 90000000).toString();
      const ifsc = 'SBIN' + Math.floor(1000 + Math.random() * 9000).toString();
      await conn.execute(
        'INSERT INTO accounts (account_number, holder_name, email, phone, date_of_birth, address, ifsc, balance, password_hash, account_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [accountNum, `Test User ${i+1}`, email, phone, '1995-05-15', '123 Main Street', ifsc, 1000, hash, 'SAVINGS']
      );
      accounts.push({ accountNumber: accountNum, email, password });
    }

    console.log('Created test accounts:', accounts);
  } catch (err) {
    console.error('Error creating test accounts:', err.message);
  } finally {
    conn.release();
    process.exit(0);
  }
})();
