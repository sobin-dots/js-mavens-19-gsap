import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const TimelineDemo = () => {
  const containerRef = useRef();
  const tl = useRef();

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .to('.item-1', { x: 50, duration: 0.5 })
      .to('.item-2', { y: 20, duration: 0.5 }, '+=0.1')
      .to('.item-3', { scale: 1.5, duration: 0.5, color: 'var(--primary)' })
      .to('.item-all', { x: 100, stagger: 0.2, duration: 0.5 });
  }, { scope: containerRef });

  return (
    <div className="glass-card" ref={containerRef}>
      <h2>2. Timelines</h2>
      <p style={{ marginBottom: '2rem', opacity: 0.7 }}>Chaining animations with precise control.</p>

      <div style={{ display: 'flex', gap: '40px', marginBottom: '2rem' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div className="item-1 item-all">Item 1: Entry</div>
          <div className="item-2 item-all">Item 2: Delay</div>
          <div className="item-3 item-all">Item 3: Scale</div>
        </div>

        <div style={{ flex: 1, display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <button className="premium-btn" onClick={() => tl.current.play()}>Play Timeline</button>
          <button className="premium-btn" onClick={() => tl.current.reverse()} style={{ background: 'var(--accent)' }}>Reverse</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '2rem' }}>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// GSAP Timeline</div>
          <code>{`const tl = gsap.timeline();
tl.to('.item-1', { x: 50 })    // Step 1
  .to('.item-2', { y: 20 }, '+=0.1') // Step 2 (Wait 0.1s)
  .to('.item-3', { scale: 1.5 });    // Step 3`}</code>
        </pre>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// HTML Structure</div>
          <code>{`<div className="container">
  <div className="item-1">Item 1</div>
  <div className="item-2">Item 2</div>
  <div className="item-3">Item 3</div>
</div>`}</code>
        </pre>
      </div>
    </div>
  );
};
