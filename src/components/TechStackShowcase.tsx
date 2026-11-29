import React from 'react';

const technologies = [
  { name: 'React', category: 'UI library', icon: 'react', color: '61DAFB', url: 'https://react.dev/learn' },
  { name: 'TypeScript', category: 'Typed JavaScript', icon: 'typescript', color: '3178C6', url: 'https://www.typescriptlang.org/docs/' },
  { name: 'Vite', category: 'Build tool', icon: 'vite', color: '646CFF', url: 'https://vite.dev/guide/' },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'tailwindcss', color: '06B6D4', url: 'https://tailwindcss.com/docs' },
  { name: 'Node.js', category: 'JavaScript runtime', icon: 'nodedotjs', color: '5FA04E', url: 'https://nodejs.org/en/learn' },
  { name: 'Express', category: 'Web server', icon: 'express', color: 'E8E8E8', url: 'https://expressjs.com/en/starter/hello-world.html' },
  { name: 'Google Gemini', category: 'AI integration', icon: 'googlegemini', color: '8E75B2', url: 'https://ai.google.dev/gemini-api/docs' },
  { name: 'Motion', category: 'UI animation', icon: 'motion', color: 'FFFFFF', url: 'https://motion.dev/docs/react' },
];

export function TechStackShowcase() {
  return (
    <section className="tech-stack-section" aria-labelledby="tech-stack-title">
      <div className="tech-stack-inner">
        <div className="tech-stack-heading">
          <span className="tech-stack-eyebrow"><span className="tech-live-dot" /> BUILT FOR THE CURRENT</span>
          <h2 id="tech-stack-title">The <span>technology</span> behind DockShark</h2>
          <p>Tools working together to keep the interface fast, expressive, and alive.</p>
        </div>
        <div className="tech-stack-grid">
          {technologies.map((technology, index) => (
            <a
              className="tech-stack-card"
              href={technology.url}
              target="_blank"
              rel="noreferrer"
              key={technology.name}
              style={{ '--tech-delay': `${index * 110}ms`, '--tech-color': `#${technology.color}` } as React.CSSProperties}
              aria-label={`${technology.name} documentation`}
            >
              <span className="tech-icon-wrap">
                <img
                  src={`https://cdn.simpleicons.org/${technology.icon}/${technology.color}`}
                  alt=""
                  width="42"
                  height="42"
                  loading="lazy"
                />
              </span>
              <span className="tech-copy">
                <strong>{technology.name}</strong>
                <small>{technology.category}</small>
              </span>
              <span className="tech-card-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="tech-stack-footer"><span /> LIVE MOTION · ORIGINAL BRAND MARKS · OPEN THE DOCS TO LEARN MORE</div>
      </div>
    </section>
  );
}
