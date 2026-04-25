import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const BasicsDemo = () => {
  const boxRef = useRef();

  const handleTo = () => {
    gsap.to(boxRef.current, { x: 200, rotation: 360, duration: 1, ease: 'back.out' });
  };

  const handleFrom = () => {
    gsap.from(boxRef.current, { x: -200, opacity: 0, scale: 0, duration: 1 });
  };

  const handleReset = () => {
    gsap.to(boxRef.current, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.5 });
  };

  return (
    <div className="glass-card">
      <h2>1. The Basics</h2>
      <p style={{ marginBottom: '2rem', opacity: 0.7 }}>Simple tweens using core methods.</p>
      
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div ref={boxRef} className="js-mavens-logo">
            <div className="logo-icon">{`{ }`}</div>
            JS MAVENS
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button className="premium-btn" onClick={handleTo}>gsap.to()</button>
          <button className="premium-btn" onClick={handleFrom} style={{ background: 'var(--accent)' }}>gsap.from()</button>
          <button className="premium-btn" onClick={handleReset} style={{ background: 'transparent', border: '1px solid var(--glass-border)' }}>Reset</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '2rem' }}>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// GSAP Code</div>
          <code>{`gsap.to(logoRef, { 
  x: 200,      // Move target right
  rotation: 360, // Spin it!
  duration: 1,  // Over 1 second
  ease: 'back'  // Bouncy finish
});`}</code>
        </pre>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// HTML Structure</div>
          <code>{`<div className="logo">
  <div className="icon">{}</div>
  JS MAVENS
</div>`}</code>
        </pre>
      </div>
    </div>
  );
};
