const fetch = require('node-fetch');

const BASE = 'http://localhost:5000/api';

async function run() {
  try {
    const from = '406254070983';
    const to = '206597474956';

    // Login as admin
    const adminLogin = await (await fetch(`${BASE}/auth/admin/login`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ username: 'admin', password: 'admin' }) })).json();
    if (!adminLogin.success) throw new Error('Admin login failed: ' + JSON.stringify(adminLogin));
    const adminToken = adminLogin.token;
    const adminHeaders = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` };

    // Get initial balances using admin token
    const b1raw = await fetch(`${BASE}/accounts/${from}/balance`, { headers: adminHeaders });
    const b1 = await b1raw.json();
    console.log('GET balance status:', b1raw.status, 'body:', b1);
    const b2raw = await fetch(`${BASE}/accounts/${to}/balance`, { headers: adminHeaders });
    const b2 = await b2raw.json();
    console.log('GET balance status:', b2raw.status, 'body:', b2);
    console.log('Initial balances:', from, b1.balance, to, b2.balance);

    // Perform transfer using admin token but with user's password
    const transferRaw = await fetch(`${BASE}/accounts/transfer`, {
      method: 'POST', headers: adminHeaders, body: JSON.stringify({ fromAccount: from, toAccount: to, amount: 50, description: 'admin test transfer', password: 'password123' })
    });
    const transferResp = await transferRaw.json();
    console.log('Transfer status:', transferRaw.status, 'body:', transferResp);
    if (!transferResp.success) throw new Error('Transfer failed: ' + JSON.stringify(transferResp));

    // Balances after transfer
    const b1After = await (await fetch(`${BASE}/accounts/${from}/balance`, { headers: adminHeaders })).json();
    const b2After = await (await fetch(`${BASE}/accounts/${to}/balance`, { headers: adminHeaders })).json();
    console.log('After transfer balances:', from, b1After.balance, to, b2After.balance);

    // Rollback
    const rbRaw = await fetch(`${BASE}/admin/transactions/rollback`, { method: 'POST', headers: adminHeaders, body: JSON.stringify({ transactionId: transferResp.transactionId, reason: 'test rollback' }) });
    const rb = await rbRaw.json();
    console.log('Rollback status:', rbRaw.status, 'body:', rb);

    // Final balances
    const b1Final = await (await fetch(`${BASE}/accounts/${from}/balance`, { headers: adminHeaders })).json();
    const b2Final = await (await fetch(`${BASE}/accounts/${to}/balance`, { headers: adminHeaders })).json();
    console.log('Final balances:', from, b1Final.balance, to, b2Final.balance);

  } catch (err) {
    console.error('ERROR during admin test:', err);
  }
}

run();
