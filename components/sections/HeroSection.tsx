import Image from 'next/image';
import TypewriterText from '@/components/ui/typewriter-text';
import PremiumButton from '@/components/ui/premium-button';
import ParallaxTilt from '@/components/ui/parallax-tilt';

const HeroSection = () => {
  return (
    <section className="section-padding pt-32">
      <div className="container-width px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="eyebrow">PREMIUM EDUCATION & MENTORSHIP</div>
            
            <div className="space-y-6">
              <h1 className="font-bold tracking-tight text-white leading-tight hover-tighten" 
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                Building <span className="relative">
                  <TypewriterText text="Tomorrow's" speed={55} cursor={true} delayAfterComplete={800} />
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-orange-500 opacity-80"></span>
                </span>
                <br />Leaders.
              </h1>
              <p className="leading-relaxed max-w-lg animate-fade-in text-[var(--secondary-text)] text-breathe"
                 style={{ fontSize: 'clamp(1.125rem, 2vw, 1.25rem)' }}>
                Long-term mentorship built on structure, discipline, and individual attention — not mass coaching.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <PremiumButton variant="primary" className="animate-fade-in-up animate-slide-up glow-ring">
                Enquire Now
              </PremiumButton>
              <PremiumButton variant="secondary" className="animate-fade-in-up animate-slide-up">
                Talk to Counselor
              </PremiumButton>
            </div>
          </div>

          <div className="relative group">
            <ParallaxTilt className="relative overflow-hidden rounded-2xl animate-fade-in">
              <Image
                src={`https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&crop=center`}
                alt="Professional education mentorship"
                height={600}
                width={800}
                className="object-cover group-hover:scale-105 transition-transform duration-700 group-hover:brightness-110"
                draggable={false}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </ParallaxTilt>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
