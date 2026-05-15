const fetch = require('node-fetch');

async function test() {
  console.log('Logging in...');
  const res = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'sarah@example.com', password: 'password123' })
  });
  const data = await res.json();
  console.log('Login:', data);

  if (!data.token) return;

  const res2 = await fetch('http://localhost:5000/api/auth/profile', {
    method: 'PUT',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    },
    body: JSON.stringify({ name: 'Sarah Updated', bodyType: 'athletic' })
  });
  const data2 = await res2.json();
  console.log('Profile Update:', data2);

  const res3 = await fetch('http://localhost:5000/api/upload', {
    method: 'GET',
    headers: { 'Authorization': 'Bearer ' + data.token }
  });
  const data3 = await res3.json();
  console.log('Uploads fetch:', data3);
}
test().catch(console.error);
