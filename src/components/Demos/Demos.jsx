import { BasicsDemo } from './BasicsDemo';
import { TimelineDemo } from './TimelineDemo';
import { ScrollDemo } from './ScrollDemo';
import { StaggerDemo } from './StaggerDemo';
import { MasterDemo } from './MasterDemo';

export const Demos = () => {
  return (
    <div style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3rem' }}>JS Mavens <span style={{ color: 'var(--primary)' }}>GSAP POC</span></h1>
        <p style={{ opacity: 0.6 }}>Explore these interactive examples during your presentation.</p>
      </header>

      <section id="basics" style={{ marginBottom: '100px' }}>
        <BasicsDemo />
      </section>

      <section id="timeline" style={{ marginBottom: '100px' }}>
        <TimelineDemo />
      </section>

      <section id="stagger" style={{ marginBottom: '100px' }}>
        <StaggerDemo />
      </section>

      <section id="master" style={{ marginBottom: '100px' }}>
        <MasterDemo />
      </section>

      <section id="scroll" style={{ marginBottom: '100px' }}>
        <ScrollDemo />
      </section>
    </div>
  );
};
