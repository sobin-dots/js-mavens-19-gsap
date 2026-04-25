import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const StaggerDemo = () => {
  const containerRef = useRef();

  const handleStagger = () => {
    gsap.fromTo('.box', 
      { scale: 0, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.5, 
        stagger: {
          each: 0.1,
          from: 'center',
          grid: 'auto'
        },
        ease: 'power2.out'
      }
    );
  };

  return (
    <div className="glass-card" ref={containerRef}>
      <h2>3. Stagger Effects</h2>
      <p style={{ marginBottom: '2rem', opacity: 0.7 }}>Animating multiple elements with timing offsets.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '2rem', width: 'fit-content' }}>
        {[...Array(15)].map((_, i) => (
          <div key={i} className="box" style={{ 
            width: '40px', 
            height: '40px', 
            background: 'var(--primary)', 
            borderRadius: '8px' 
          }}></div>
        ))}
      </div>

      <button className="premium-btn" onClick={handleStagger}>Start Stagger</button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '2rem' }}>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// GSAP Stagger</div>
          <code>{`gsap.from('.box', {
  opacity: 0,
  scale: 0,
  stagger: {
    each: 0.1,    // Delay between items
    from: 'center' // Start from middle
  }
});`}</code>
        </pre>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// HTML Structure</div>
          <code>{`<div className="grid">
  {items.map(i => (
    <div className="box" />
  ))}
</div>`}</code>
        </pre>
      </div>
    </div>
  );
};
