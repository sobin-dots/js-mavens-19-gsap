import { useRef } from 'react';
import gsap from 'gsap';
import { Shield, Layout, Cpu, Activity } from 'lucide-react';

export const MasterDemo = () => {
  const containerRef = useRef();

  const runMasterAnimation = () => {
    const tl = gsap.timeline();

    // Reset
    tl.set('.m-item', { opacity: 0, y: 50, scale: 0.8 });
    tl.set('.m-bg', { scaleX: 0 });

    tl.to('.m-bg', { scaleX: 1, duration: 0.8, ease: 'power4.inOut' })
      .to('.m-title', { opacity: 1, y: 0, duration: 0.5 }, '-=0.2')
      .to('.m-card', { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        stagger: 0.1, 
        duration: 0.6, 
        ease: 'back.out(1.7)' 
      }, '-=0.3')
      .to('.m-icon', { 
        rotation: 360, 
        color: 'var(--primary)', 
        duration: 1, 
        stagger: 0.1 
      }, '-=0.5')
      .to('.m-glow', { 
        opacity: 0.5, 
        scale: 1.2, 
        repeat: -1, 
        yoyo: true, 
        duration: 2 
      });
  };

  return (
    <div className="glass-card" ref={containerRef} style={{ overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>5. Master Demo: Complex Sequences</h2>
          <p style={{ opacity: 0.7 }}>A combination of multiple techniques: Timelines, Staggers, and Easing.</p>
        </div>
        <button className="premium-btn" onClick={runMasterAnimation}>Run Master Reveal</button>
      </div>

      <div style={{ position: 'relative', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '40px', minHeight: '300px' }}>
        <div className="m-bg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'var(--primary)', transformOrigin: 'left' }}></div>
        
        <h3 className="m-item m-title" style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>System Dashboard</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {[
            { icon: <Shield />, label: 'Security' },
            { icon: <Layout />, label: 'Layout' },
            { icon: <Cpu />, label: 'Core' },
            { icon: <Activity />, label: 'Status' }
          ].map((item, i) => (
            <div key={i} className="m-item m-card glass-card" style={{ padding: '20px', textAlign: 'center', background: 'rgba(255,255,255,0.05)' }}>
              <div className="m-icon" style={{ marginBottom: '10px', display: 'inline-block' }}>{item.icon}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.label}</div>
              <div className="m-glow" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: 'inherit', boxShadow: '0 0 20px var(--primary)', opacity: 0, pointerEvents: 'none' }}></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '2rem' }}>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// GSAP Master Timeline</div>
          <code>{`const tl = gsap.timeline();
tl.to('.bg-line', { scaleX: 1 })
  .to('.cards', { 
    opacity: 1, 
    y: 0, 
    stagger: 0.1,
    ease: 'back.out' 
  })
  .to('.icons', { rotation: 360 }, '-=0.5');`}</code>
        </pre>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// HTML Structure</div>
          <code>{`<div className="dashboard">
  <div className="bg-line" />
  <div className="grid">
    <Card className="m-card" />
    <Card className="m-card" />
  </div>
</div>`}</code>
        </pre>
      </div>
    </div>
  );
};
