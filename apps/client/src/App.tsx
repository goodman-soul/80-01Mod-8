import { useState, useEffect } from 'react';
import PatrolMap from './pages/PatrolMap';
import './App.less';

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  return <PatrolMap />;
}

export default App;
