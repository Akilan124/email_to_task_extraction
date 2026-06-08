fetch('http://localhost:3001/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: "Test Task from CLI",
    description: "If you see this, the backend is receiving tasks correctly!",
    status: "pending",
    source: "manual"
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
