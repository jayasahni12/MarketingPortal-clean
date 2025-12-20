const http = require('http');

const data = JSON.stringify({
  name: 'Test Script',
  email: 'script@test.com',
  message: 'This is a test from the backend script.'
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/contacts',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  console.log(`StatusCode: ${res.statusCode}`);
  console.log('Headers:', res.headers);

  res.on('data', (d) => {
    process.stdout.write(d);
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
});

req.write(data);
req.end();
