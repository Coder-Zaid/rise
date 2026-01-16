'use client';

import { useEffect, useRef } from 'react';

const AnimatedGradientBg = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    let animationId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      time += 0.005;

      // Create animated gradient mesh
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      
      // Animated color stops
      const hue1 = (Math.sin(time * 0.5) + 1) * 60;
      const hue2 = (Math.sin(time * 0.3) + 1) * 120;
      const hue3 = (Math.sin(time * 0.7) + 1) * 180;

      gradient.addColorStop(0, `hsla(${hue1}, 70%, 15%, 0.8)`);
      gradient.addColorStop(0.5, `hsla(${hue2}, 60%, 10%, 0.6)`);
      gradient.addColorStop(1, `hsla(${hue3}, 50%, 8%, 0.4)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add subtle noise texture
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 10 - 5;
        data[i] += noise;
        data[i + 1] += noise;
        data[i + 2] += noise;
        data[i + 3] = data[i + 3] * 0.95; // Slight darkening
      }

      ctx.putImageData(imageData, 0, 0);

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-30"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default AnimatedGradientBg;
