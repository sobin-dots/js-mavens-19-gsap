import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const ScrollDemo = () => {
  const sectionRef = useRef();

  useGSAP(() => {
    gsap.to('.scroll-box', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
        markers: false // Set to true for debugging
      },
      x: 300,
      rotation: 360,
      borderRadius: '50%',
      backgroundColor: 'var(--accent)'
    });
  }, { scope: sectionRef });

  return (
    <div className="glass-card" ref={sectionRef}>
      <h2>4. ScrollTrigger</h2>
      <p style={{ marginBottom: '2rem', opacity: 0.7 }}>Magic that happens as you scroll. (Try scrolling!)</p>

      <div style={{ height: '300px', display: 'flex', alignItems: 'center' }}>
        <div className="scroll-box" style={{ 
          width: '80px', 
          height: '80px', 
          background: 'var(--primary)', 
          borderRadius: '12px',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 'bold'
        }}>SCROLL</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '2rem' }}>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// GSAP ScrollTrigger</div>
          <code>{`gsap.to('.scroll-box', {
  scrollTrigger: {
    trigger: '.container',
    scrub: true,   // Sync with scroll
    start: 'top 50%', // Trigger point
  },
  x: 300,
  rotation: 360
});`}</code>
        </pre>
        <pre>
          <div style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>// HTML Structure</div>
          <code>{`<div className="container">
  <div className="scroll-box">
    SCROLL
  </div>
</div>`}</code>
        </pre>
      </div>
    </div>
  );
};
