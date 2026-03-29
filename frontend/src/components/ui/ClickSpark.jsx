import { useRef, useEffect, useCallback } from 'react';

const ClickSpark = ({
  sparkColor = '#fff',
  sparkSize = 10,
  sparkRadius = 15,
  sparkCount = 8,
  duration = 400,
  easing = 'ease-out',
  extraScale = 1.0,
}) => {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let resizeTimeout;

    const resizeCanvas = () => {
      const { width, height } = parent.getBoundingClientRect();
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    resizeCanvas();
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);
  const easeFunction = easing === 'ease-out' ? easeOutQuart : (x) => x;

  const animate = useCallback((timestamp) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!startTimeRef.current) startTimeRef.current = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let activeSparks = false;

    sparksRef.current = sparksRef.current.map((sparkGroup) => {
      const elapsed = timestamp - sparkGroup.startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeFunction(progress);

      if (progress < 1) {
        activeSparks = true;
        const currentRadius = sparkRadius + (sparkRadius * 2 * easedProgress) * extraScale;
        const currentSize = sparkSize * (1 - easedProgress);

        sparkGroup.particles.forEach((particle) => {
          const x = sparkGroup.x + Math.cos(particle.angle) * currentRadius;
          const y = sparkGroup.y + Math.sin(particle.angle) * currentRadius;

          ctx.beginPath();
          ctx.arc(x, y, currentSize, 0, Math.PI * 2);
          ctx.fillStyle = sparkColor;
          ctx.fill();
        });
      }
      return { ...sparkGroup, progress };
    }).filter(group => group.progress < 1);

    if (activeSparks) {
      requestAnimationFrame(animate);
    } else {
      startTimeRef.current = null;
    }
  }, [duration, easeFunction, extraScale, sparkColor, sparkRadius, sparkSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newParticles = Array.from({ length: sparkCount }).map((_, i) => ({
        angle: (Math.PI * 2 * i) / sparkCount
      }));

      sparksRef.current.push({
        x,
        y,
        startTime: performance.now(),
        particles: newParticles,
        progress: 0
      });

      requestAnimationFrame(animate);
    };

    // Attach to document to catch clicks anywhere.
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [animate, sparkCount]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};

export default ClickSpark;
