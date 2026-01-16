'use client';

import { useEffect, useRef } from 'react';

const ValueHighlights = () => {
  const observerRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    observerRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      title: "Structured Curriculum",
      description: "Research-backed learning pathways with proven methodologies",
      icon: "📚"
    },
    {
      title: "1:1 Mentorship",
      description: "Personalized guidance from experienced education professionals",
      icon: "👥"
    },
    {
      title: "Progress Tracking",
      description: "Measurable growth milestones with regular parent updates",
      icon: "📊"
    },
    {
      title: "Long-term Focus",
      description: "Building foundations for sustained academic success",
      icon: "🎯"
    },
    {
      title: "Parent Partnership",
      description: "Collaborative approach with regular involvement",
      icon: "🤝"
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-width px-6 lg:px-16">
        <div className="text-center space-y-6 mb-16">
          <h2 className="font-bold text-white mb-4 hover-tighten"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Why Parents Choose RISE
          </h2>
          <p className="text-width-md text-lg text-[var(--secondary-text)] mx-auto text-breathe"
             style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
            We combine academic excellence with emotional intelligence to nurture well-rounded individuals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) observerRef.current[index] = el;
              }}
              className={`card-surface p-8 text-center space-y-4 scroll-animate stagger-${index + 1} group relative overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-1 transition-all duration-500 card-border-animate`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-4xl mb-3 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 icon-breathe">{value.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3 relative hover-tighten">
                {value.title}
                <span className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              </h3>
              <p className="text-[var(--secondary-text)] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueHighlights;
