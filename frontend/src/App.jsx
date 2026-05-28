import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [status, setStatus] = useState('')

  useEffect(() => {
    axios.get('/api/health')
      .then(response => setStatus(response.data.status))
      .catch(err => setStatus('error: ' + err.message))
  }, [])

  return (
    <div style={{ padding: '40px' }}>
      <h1>Enterprise DevOps Platform</h1>
      <h2>Frontend Running</h2>
      <h3>Backend Status: {status}</h3>
    </div>
  )
}

export default App
