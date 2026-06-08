fetch('http://localhost:3001/api/auth/send-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ whatsapp: '+919944004192' })
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
