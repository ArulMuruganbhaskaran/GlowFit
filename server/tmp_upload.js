const fetch = require('node-fetch');
const FormData = require('form-data');
const fs = require('fs');

async function test() {
  console.log('Logging in...');
  const res = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'sarah@example.com', password: 'password123' })
  });
  const data = await res.json();
  const token = data.token;
  if (!token) {
    console.log("No token", data);
    return;
  }

  console.log('Creating dummy image.jpg');
  fs.writeFileSync('dummy.jpg', 'dummy content');

  const form = new FormData();
  form.append('image', fs.createReadStream('dummy.jpg'));
  form.append('r', '200');
  form.append('g', '150');
  form.append('b', '100');

  console.log('Uploading...');
  const res2 = await fetch('http://localhost:5000/api/upload', {
    method: 'POST',
    headers: { 
      'Authorization': 'Bearer ' + token,
      ...form.getHeaders()
    },
    body: form
  });

  const uploadResult = await res2.json();
  console.log("Upload result:", uploadResult);

  // cleanup
  fs.unlinkSync('dummy.jpg');
}

test().catch(err => console.error(err));
