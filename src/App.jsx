import { useState } from 'react';
import './styles/index.css';
import { Presentation } from './components/Presentation/Presentation';
import { Demos } from './components/Demos/Demos';
import { Play, Grid } from 'lucide-react';

function App() {
  const [mode, setMode] = useState('presentation'); // 'presentation' or 'demo'

  return (
    <div className="app">
      <nav style={{ 
        position: 'fixed', 
        top: '20px', 
        right: '20px', 
        zIndex: 1000, 
        display: 'flex', 
        gap: '10px' 
      }}>
        <button 
          className="premium-btn" 
          onClick={() => setMode('presentation')}
          style={{ opacity: mode === 'presentation' ? 1 : 0.6 }}
        >
          <Play size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Presentation
        </button>
        <button 
          className="premium-btn" 
          onClick={() => setMode('demo')}
          style={{ 
            opacity: mode === 'demo' ? 1 : 0.6,
            background: 'var(--accent)'
          }}
        >
          <Grid size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Interactive Demos
        </button>
      </nav>

      {mode === 'presentation' ? (
        <Presentation />
      ) : (
        <Demos />
      )}
    </div>
  );
}

export default App;
