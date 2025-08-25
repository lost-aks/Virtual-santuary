import { useRef, useEffect, useState } from 'react';

export default function SimpleBeachScene() {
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
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.6);
        skyGradient.addColorStop(0, '#87CEEB');
        skyGradient.addColorStop(1, '#FFE4B5');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);

        // Draw sun
        ctx.beginPath();
        ctx.fillStyle = '#FFD700';
        ctx.arc(canvas.width * 0.85, canvas.height * 0.15, 40, 0, Math.PI * 2);
        ctx.fill();

        // Draw sun rays
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI * 2) / 8 + time;
          const x1 = canvas.width * 0.85 + Math.cos(angle) * 60;
          const y1 = canvas.height * 0.15 + Math.sin(angle) * 60;
          const x2 = canvas.width * 0.85 + Math.cos(angle) * 80;
          const y2 = canvas.height * 0.15 + Math.sin(angle) * 80;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // Draw clouds
        for (let i = 0; i < 3; i++) {
          const x = (canvas.width * 0.25 * i) + Math.sin(time * 0.5 + i) * 15;
          const y = canvas.height * 0.12 + Math.cos(time * 0.3 + i) * 8;
          
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(x, y, 20, 0, Math.PI * 2);
          ctx.arc(x + 20, y, 28, 0, Math.PI * 2);
          ctx.arc(x + 40, y, 20, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw ocean
        const oceanGradient = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height);
        oceanGradient.addColorStop(0, '#4682B4');
        oceanGradient.addColorStop(1, '#191970');
        ctx.fillStyle = oceanGradient;
        ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

        // Draw waves
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        for (let wave = 0; wave < 5; wave++) {
          ctx.beginPath();
          const waveY = canvas.height * 0.6 + wave * 20;
          for (let x = 0; x <= canvas.width; x += 10) {
            const y = waveY + Math.sin((x * 0.02) + time * 2 + wave) * 8;
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        // Draw beach sand
        ctx.fillStyle = '#F5DEB3';
        ctx.fillRect(0, canvas.height * 0.75, canvas.width, canvas.height * 0.25);

        // Draw palm trees
        for (let i = 0; i < 3; i++) {
          const x = canvas.width * 0.2 + i * canvas.width * 0.3;
          const baseY = canvas.height * 0.75;
          
          // Palm trunk
          ctx.strokeStyle = '#8B4513';
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(x, baseY);
          ctx.quadraticCurveTo(x + 10, baseY - 40, x + 15, baseY - 80);
          ctx.stroke();
          
          // Palm leaves
          ctx.strokeStyle = '#228B22';
          ctx.lineWidth = 4;
          for (let j = 0; j < 6; j++) {
            const angle = (j * Math.PI * 2) / 6 + Math.sin(time + i) * 0.1;
            const leafLength = 40;
            ctx.beginPath();
            ctx.moveTo(x + 15, baseY - 80);
            ctx.lineTo(
              x + 15 + Math.cos(angle) * leafLength,
              baseY - 80 + Math.sin(angle) * leafLength
            );
            ctx.stroke();
          }
        }

        // Draw seagulls
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          const x = canvas.width * 0.1 + i * canvas.width * 0.25 + Math.sin(time + i) * 50;
          const y = canvas.height * 0.3 + Math.cos(time * 1.5 + i) * 30;
          
          ctx.beginPath();
          ctx.moveTo(x - 8, y);
          ctx.quadraticCurveTo(x, y - 4, x + 8, y);
          ctx.moveTo(x - 6, y + 2);
          ctx.quadraticCurveTo(x, y - 2, x + 6, y + 2);
          ctx.stroke();
        }

        // Draw sand particles
        ctx.fillStyle = 'rgba(245, 222, 179, 0.6)';
        for (let i = 0; i < 15; i++) {
          const x = (canvas.width / 15) * i + Math.sin(time * 3 + i) * 20;
          const y = canvas.height * 0.8 + Math.cos(time * 2 + i) * 5;
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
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
      console.error('Beach scene error:', error);
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-blue-100 to-yellow-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-blue-700">Loading Beach Paradise...</p>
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
        <p className="text-sm">🏖️ Beach Paradise - Listen to the calming waves</p>
      </div>
    </div>
  );
}