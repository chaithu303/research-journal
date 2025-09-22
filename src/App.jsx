import { useEffect, useState } from 'react';

function App() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/health')
      .then(res => res.json())
      .then(data => setHealth(data.ok));
  }, []);

  return (
    <div>
      <h1>Research Journal Management System</h1>
      <p>Backend health: {health ? "✅ OK" : "❌ Down"}</p>
    </div>
  );
}

export default App;
