import { useRef, useEffect, useState } from 'react';

export default function SimpleForestScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size
      const resizeCanvas = () => {
        const rect = canvas.parentElement?.getBoundingClientRect();
        if (rect) {
          canvas.width = rect.width;
          canvas.height = rect.height;
        }
      };
      
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      let time = 0;

      const animate = () => {
        time += 0.01;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw sky gradient
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGradient.addColorStop(0, '#87CEEB');
        skyGradient.addColorStop(1, '#98FB98');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw sun
        ctx.beginPath();
        ctx.fillStyle = '#FFD700';
        ctx.arc(canvas.width * 0.8, canvas.height * 0.2, 30, 0, Math.PI * 2);
        ctx.fill();

        // Draw clouds
        for (let i = 0; i < 3; i++) {
          const x = (canvas.width * 0.2 * i) + Math.sin(time + i) * 20;
          const y = canvas.height * 0.15 + Math.cos(time + i) * 10;
          
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(x, y, 25, 0, Math.PI * 2);
          ctx.arc(x + 25, y, 35, 0, Math.PI * 2);
          ctx.arc(x + 50, y, 25, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw mountains in background
        ctx.fillStyle = '#696969';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.7);
        for (let x = 0; x <= canvas.width; x += 50) {
          const y = canvas.height * 0.5 + Math.sin(x * 0.01) * 50;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.fill();

        // Draw trees
        for (let i = 0; i < 15; i++) {
          const x = (canvas.width / 15) * i + Math.sin(time + i) * 5;
          const baseY = canvas.height * 0.7 + Math.sin(i * 0.5) * 20;
          const height = 60 + Math.sin(i) * 20;
          
          // Tree trunk
          ctx.fillStyle = '#8B4513';
          ctx.fillRect(x - 3, baseY, 6, 20);
          
          // Tree leaves
          ctx.fillStyle = '#228B22';
          ctx.beginPath();
          ctx.arc(x, baseY - height + 20, 25, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = '#32CD32';
          ctx.beginPath();
          ctx.arc(x, baseY - height + 15, 20, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw grass
        ctx.fillStyle = '#90EE90';
        for (let x = 0; x < canvas.width; x += 5) {
          const grassHeight = 10 + Math.sin(x * 0.1 + time) * 3;
          ctx.fillRect(x, canvas.height * 0.7, 2, grassHeight);
        }

        // Draw floating particles
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        for (let i = 0; i < 20; i++) {
          const x = (canvas.width / 20) * i + Math.sin(time * 2 + i) * 30;
          const y = canvas.height * 0.3 + Math.cos(time + i) * 100;
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        animationRef.current = requestAnimationFrame(animate);
      };

      setIsLoading(false);
      animate();

      return () => {
        window.removeEventListener('resize', resizeCanvas);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    } catch (error) {
      console.error('Forest scene error:', error);
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-teal-100 to-green-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-green-700">Loading Forest Sanctuary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-2 rounded-lg">
        <p className="text-sm">🌲 Forest Sanctuary - Find peace among ancient trees</p>
      </div>
    </div>
  );
}