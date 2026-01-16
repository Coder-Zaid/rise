import CountUp from '@/components/ui/count-up';

const ResultsSection = () => {
  const stats = [
    { number: 400, label: "Families Trust RISE", suffix: "+" },
    { number: 95, label: "College Acceptance Rate", suffix: "%" },
    { number: 15, label: "Years of Excellence", suffix: "+" },
    { number: 50, label: "Expert Mentors", suffix: "+" }
  ];

  return (
    <section className="section-padding">
      <div className="container-width px-6 lg:px-16">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-bold text-white mb-4 hover-tighten"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Proven Results
          </h2>
          <p className="text-width-md text-lg text-[var(--secondary-text)] mx-auto text-breathe"
             style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
            Numbers that speak to our commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="relative">
                <CountUp 
                  end={stat.number} 
                  suffix={stat.suffix} 
                  duration={2000}
                  className="text-4xl lg:text-5xl font-bold text-[var(--cta-orange)] mb-2"
                />
                <div className="absolute -inset-2 rounded-full bg-orange-500/10 scale-0 animate-pulse"></div>
              </div>
              <p className="text-[var(--secondary-text)] leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
