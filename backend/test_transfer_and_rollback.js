const fetch = require('node-fetch');

const BASE = 'http://localhost:5000/api';

async function run() {
  try {
    const from = '406254070983';
    const to = '206597474956';
    // Login as sender
    const loginRaw = await fetch(`${BASE}/auth/login`, {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ accountNumber: from, password: 'password123' })
    });
    const loginResp = await loginRaw.json();
    console.log('Login raw status:', loginRaw.status, 'body:', loginResp);
    if (!loginResp.success) throw new Error('User login failed: ' + JSON.stringify(loginResp));
    const token = loginResp.token;
    const headers = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };

    // Get initial balances
    const b1 = await (await fetch(`${BASE}/accounts/${from}/balance`, { headers })).json();
    const b2 = await (await fetch(`${BASE}/accounts/${to}/balance`, { headers })).json();
    console.log('Initial balances:', from, b1.balance, to, b2.balance);

    // Do transfer
    const transferResp = await (await fetch(`${BASE}/accounts/transfer`, {
      method: 'POST', headers, body: JSON.stringify({ fromAccount: from, toAccount: to, amount: 50, description: 'test transfer', password: 'password123' })
    })).json();
    console.log('Transfer response:', transferResp);
    if (!transferResp.success) throw new Error('Transfer failed: ' + JSON.stringify(transferResp));

    // Balances after transfer
    const b1After = await (await fetch(`${BASE}/accounts/${from}/balance`, { headers })).json();
    const b2After = await (await fetch(`${BASE}/accounts/${to}/balance`, { headers })).json();
    console.log('After transfer balances:', from, b1After.balance, to, b2After.balance);

    // Login as admin
    const adminLogin = await (await fetch(`${BASE}/auth/admin/login`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ username: 'admin', password: 'admin' }) })).json();
    if (!adminLogin.success) throw new Error('Admin login failed: ' + JSON.stringify(adminLogin));
    const adminToken = adminLogin.token;
    const adminHeaders = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` };

    // Rollback
    const rb = await (await fetch(`${BASE}/admin/transactions/rollback`, { method: 'POST', headers: adminHeaders, body: JSON.stringify({ transactionId: transferResp.transactionId, reason: 'test rollback' }) })).json();
    console.log('Rollback response:', rb);

    // Final balances
    const b1Final = await (await fetch(`${BASE}/accounts/${from}/balance`, { headers })).json();
    const b2Final = await (await fetch(`${BASE}/accounts/${to}/balance`, { headers })).json();
    console.log('Final balances:', from, b1Final.balance, to, b2Final.balance);

  } catch (err) {
    console.error('ERROR during test:', err);
  }
}

run();
