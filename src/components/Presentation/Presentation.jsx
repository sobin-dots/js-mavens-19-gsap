import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { usePresentation } from '../../hooks/usePresentation';
import { Terminal, Zap, Layers, MousePointer2 } from 'lucide-react';

export const Presentation = () => {
  const containerRef = useRef();
  const { currentSlide, nextSlide, prevSlide } = usePresentation(8);
  const slideRefs = useRef([]);

  useEffect(() => {
    // Hide all slides initially except current
    slideRefs.current.forEach((slide, i) => {
      if (i !== currentSlide) {
        gsap.set(slide, { autoAlpha: 0, x: 100 });
      } else {
        gsap.to(slide, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power3.out' });
      }
    });
  }, [currentSlide]);

  const slides = [
    {
      title: "Mastering Web Animations",
      subtitle: "The Power of GSAP",
      icon: <Zap size={80} color="var(--primary)" />,
      content: "Presented by JS Mavens"
    },
    {
      title: "What is GSAP?",
      subtitle: "GreenSock Animation Platform",
      points: [
        "Unrivaled Performance",
        "Framework Agnostic",
        "Solved Browser Inconsistencies",
        "Extreme Customization"
      ],
      icon: <Terminal size={40} />
    },
    {
      title: "The Core: Tweens",
      subtitle: "gsap.to(), .from(), .fromTo()",
      code: "gsap.to('.logo', { x: 100, duration: 1 });",
      icon: <MousePointer2 size={40} />
    },
    {
      title: "The Brain: Timelines",
      subtitle: "Complex Sequences Made Simple",
      code: "const tl = gsap.timeline();\ntl.to('.a', {x:100}).to('.b', {y:100});",
      icon: <Layers size={40} />
    },
    {
      title: "The Star: ScrollTrigger",
      subtitle: "Animation based on scroll position",
      points: [
        "Parallax Effects",
        "Pinning elements",
        "Scroll-linked animations",
        "Bi-directional control"
      ]
    },
    {
      title: "The Masterpiece",
      subtitle: "Complex Real-world Sequences",
      points: [
        "Dashboard Reveals",
        "State Transitions",
        "Micro-interactions",
        "Dynamic Layouts"
      ],
      icon: <Zap size={40} color="var(--accent)" />
    },
    {
      title: "Pros & Cons",
      subtitle: "Is GSAP right for you?",
      pros: [
        "Extreme Performance (60fps)",
        "Framework Agnostic",
        "Massive Plugin Ecosystem",
        "Solves Browser Inconsistencies"
      ],
      cons: [
        "Slight Learning Curve",
        "Bundle Size (vs. Native CSS)",
        "Pricing for Pro Plugins"
      ],
      icon: <Layers size={40} color="var(--primary)" />
    },
    {
      title: "Let's See It In Action",
      subtitle: "Jump into the demos!",
      content: "Use the toggle in the top right to explore."
    }
  ];

  return (
    <div className="presentation-container" ref={containerRef}>
      {slides.map((slide, i) => (
        <div 
          key={i} 
          className={`slide ${i === currentSlide ? 'active' : ''}`}
          ref={el => slideRefs.current[i] = el}
        >
          <div className="glass-card" style={{ textAlign: 'center', minWidth: '600px' }}>
            {slide.icon && <div style={{ marginBottom: '2rem' }}>{slide.icon}</div>}
            <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>{slide.title}</h1>
            <h2 style={{ color: 'var(--primary)', marginBottom: '2rem' }}>{slide.subtitle}</h2>
            
            {slide.points && (
              <ul style={{ listStyle: 'none', textAlign: 'left', display: 'inline-block' }}>
                {slide.points.map((p, j) => (
                  <li key={j} style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                    <Zap size={20} style={{ marginRight: '10px', color: 'var(--accent)' }} inline /> {p}
                  </li>
                ))}
              </ul>
            )}

            {slide.code && (
              <pre>
                <code>{slide.code}</code>
              </pre>
            )}

            {slide.pros && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', textAlign: 'left', marginTop: '2rem' }}>
                <div>
                  <h3 style={{ color: '#22c55e', marginBottom: '1rem' }}>Pros</h3>
                  <ul style={{ listStyle: 'none' }}>
                    {slide.pros.map((p, j) => (
                      <li key={j} style={{ marginBottom: '0.8rem', fontSize: '1.2rem' }}>✓ {p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 style={{ color: '#ef4444', marginBottom: '1rem' }}>Cons</h3>
                  <ul style={{ listStyle: 'none' }}>
                    {slide.cons.map((c, j) => (
                      <li key={j} style={{ marginBottom: '0.8rem', fontSize: '1.2rem' }}>✗ {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {slide.content && <p style={{ fontSize: '1.2rem', marginTop: '2rem', opacity: 0.8 }}>{slide.content}</p>}
          </div>
        </div>
      ))}

      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '20px' }}>
        <button className="premium-btn" onClick={prevSlide} style={{ background: 'transparent', border: '1px solid var(--glass-border)' }}>Back</button>
        <span style={{ alignSelf: 'center', opacity: 0.5 }}>{currentSlide + 1} / {slides.length}</span>
        <button className="premium-btn" onClick={nextSlide}>Next</button>
      </div>
    </div>
  );
};
