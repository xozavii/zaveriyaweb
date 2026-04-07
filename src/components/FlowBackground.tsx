import { useEffect, useRef } from 'react';

export default function FlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', resize);
    resize();

    // Line properties
    const lines: { x: number; y: number; length: number; speed: number; opacity: number; width: number }[] = [];
    const lineCount = 40;

    for (let i = 0; i < lineCount; i++) {
      lines.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 200 + 100,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.2 + 0.05,
        width: Math.random() * 1 + 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Get current accent color from CSS variable
      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() || '#f472b6';
      
      // Draw flowing lines
      ctx.strokeStyle = accentColor;
      
      lines.forEach((line) => {
        ctx.beginPath();
        ctx.lineWidth = line.width;
        ctx.globalAlpha = line.opacity;
        
        // Create a slight curve for the "flow"
        const curveOffset = Math.sin(Date.now() * 0.001 + line.x * 0.01) * 20;
        
        ctx.moveTo(line.x, line.y);
        ctx.lineTo(line.x + line.length, line.y + curveOffset);
        ctx.stroke();

        // Move lines
        line.x += line.speed;
        if (line.x > width) {
          line.x = -line.length;
          line.y = Math.random() * height;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-30"
    />
  );
}
