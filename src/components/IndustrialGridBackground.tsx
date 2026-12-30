import React, { useEffect, useRef } from 'react';

interface IndustrialGridBackgroundProps {
  opacity?: number;
  isDarkMode?: boolean;
}

export const IndustrialGridBackground: React.FC<IndustrialGridBackgroundProps> = ({
  opacity = 0.4,
  isDarkMode = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Crosshair ticks
    const tickStep = 96;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 0.015;

      // Coordinate Crosshairs & Dots
      ctx.fillStyle = isDarkMode ? 'rgba(255, 84, 0, 0.15)' : 'rgba(255, 84, 0, 0.22)';
      ctx.strokeStyle = isDarkMode ? 'rgba(255, 84, 0, 0.08)' : 'rgba(120, 110, 90, 0.2)';
      ctx.lineWidth = 1;

      for (let x = 48; x < width; x += tickStep) {
        for (let y = 48; y < height; y += tickStep) {
          // Draw subtle crosshair
          const size = 3;
          ctx.beginPath();
          ctx.moveTo(x - size, y);
          ctx.lineTo(x + size, y);
          ctx.moveTo(x, y - size);
          ctx.lineTo(x, y + size);
          ctx.stroke();

          // Ambient subtle pulsing focal points
          if ((x + y) % (tickStep * 3) === 0) {
            const glow = (Math.sin(phase + (x * 0.01) + (y * 0.01)) + 1) * 0.5;
            ctx.fillStyle = `rgba(0, 71, 255, ${0.15 + glow * 0.25})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity }}
    />
  );
};

export default IndustrialGridBackground;
