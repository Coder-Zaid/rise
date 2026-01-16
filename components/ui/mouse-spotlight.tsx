'use client';

import { useEffect, useRef } from 'react';

const MouseSpotlight = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    let mouseX = 50;
    let mouseY = 50;
    let targetX = 50;
    let targetY = 50;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    };

    const animate = () => {
      // Smooth easing
      const easing = 0.08;
      mouseX += (targetX - mouseX) * easing;
      mouseY += (targetY - mouseY) * easing;

      spotlight.style.setProperty('--mouse-x', `${mouseX}%`);
      spotlight.style.setProperty('--mouse-y', `${mouseY}%`);
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Add hover state
    const handleMouseEnter = () => {
      spotlight.classList.add('active');
    };

    const handleMouseLeave = () => {
      spotlight.classList.remove('active');
      targetX = 50;
      targetY = 50;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    // Start animation loop
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return <div ref={spotlightRef} className="mouse-spotlight" />;
};

export default MouseSpotlight;
