Feature('ReqRes API tests');

Scenario('API_Scenario_1 - list users and print odd IDs', async ({ I }) => {
  const res = await I.sendGetRequest('/api/users?page=1');
  I.assertEqual(res.status, 200);
  const users = res.data.data || [];
  const oddUsers = users.filter(u => u.id % 2 === 1);
  // Print to console (and will appear in report)
  console.log('Odd-ID users:', oddUsers.map(u => ({id:u.id, email:u.email})));
});

Scenario('API_Scenario_2 - create new user and validate creation date', async ({ I }) => {
  const payload = { name: 'morpheus', job: 'leader' };
  const res = await I.sendPostRequest('/api/users', payload);
  I.assertEqual(res.status, 201);
  I.assertEqual(res.data.name, payload.name);
  I.assertEqual(res.data.job, payload.job);
  // createdAt should contain today's date (ISO)
  const createdAt = new Date(res.data.createdAt);
  const today = new Date();
  if (createdAt.toDateString() !== today.toDateString()) {
    throw new Error('createdAt is not today: ' + res.data.createdAt);
  }
});

Scenario('API_Scenario_3 - update user and validate response', async ({ I }) => {
  const payload = { name: 'morpheus', job: 'zion resident' };
  const res = await I.sendPutRequest('/api/users/2', payload);
  I.assertEqual(res.status, 200);
  I.assertEqual(res.data.name, payload.name);
  I.assertEqual(res.data.job, payload.job);
});

Scenario('API_Scenario_4 - delay param and response time validation (parametrized)', async ({ I }) => {
  for (const delay of [0, 3]) {
    const start = Date.now();
    const res = await I.sendGetRequest('/api/users?delay=' + delay);
    const elapsed = Date.now() - start;
    // Verify status and response time <= 1000ms (1s)
    if (elapsed > 1000) {
      throw new Error('Response took longer than 1s for delay=' + delay + ' (took ' + elapsed + 'ms)');
    }
    I.assertEqual(res.status, 200);
  }
});

Scenario('API_Scenario_5 - login without password should fail', async ({ I }) => {
  const res = await I.sendPostRequest('/api/login', { email: 'peter@klaven' });
  I.assertEqual(res.status, 400);
  I.assertEqual(res.data.error, 'Missing password');
});
