import { useRef, useEffect, useState } from 'react';

export default function SimpleMountainScene() {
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
        time += 0.008;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw sky gradient
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.7);
        skyGradient.addColorStop(0, '#87CEEB');
        skyGradient.addColorStop(1, '#B0E0E6');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw sun
        ctx.beginPath();
        ctx.fillStyle = '#FFD700';
        ctx.arc(canvas.width * 0.2, canvas.height * 0.2, 35, 0, Math.PI * 2);
        ctx.fill();

        // Draw distant mountains (background)
        ctx.fillStyle = '#9370DB';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.6);
        for (let x = 0; x <= canvas.width; x += 100) {
          const y = canvas.height * 0.4 + Math.sin(x * 0.005 + 1) * 80;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.fill();

        // Draw middle mountains
        ctx.fillStyle = '#708090';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.7);
        for (let x = 0; x <= canvas.width; x += 80) {
          const y = canvas.height * 0.5 + Math.sin(x * 0.008 + 0.5) * 100;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.fill();

        // Draw foreground mountains
        ctx.fillStyle = '#2F4F4F';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.8);
        for (let x = 0; x <= canvas.width; x += 60) {
          const y = canvas.height * 0.6 + Math.sin(x * 0.01) * 120;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.fill();

        // Draw snow caps
        ctx.fillStyle = '#FFFAFA';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.8);
        for (let x = 0; x <= canvas.width; x += 60) {
          const y = canvas.height * 0.6 + Math.sin(x * 0.01) * 120;
          if (y < canvas.height * 0.65) {
            ctx.lineTo(x, y);
          }
        }
        ctx.lineTo(canvas.width, canvas.height * 0.65);
        ctx.lineTo(0, canvas.height * 0.65);
        ctx.fill();

        // Draw clouds
        for (let i = 0; i < 4; i++) {
          const x = (canvas.width * 0.2 * i) + Math.sin(time * 0.5 + i) * 30;
          const y = canvas.height * 0.15 + Math.cos(time * 0.3 + i) * 15;
          
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(x, y, 30, 0, Math.PI * 2);
          ctx.arc(x + 30, y, 40, 0, Math.PI * 2);
          ctx.arc(x + 60, y, 30, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw valley floor
        ctx.fillStyle = '#556B2F';
        ctx.fillRect(0, canvas.height * 0.85, canvas.width, canvas.height * 0.15);

        // Draw pine trees
        for (let i = 0; i < 12; i++) {
          const x = (canvas.width / 12) * i + Math.sin(time + i) * 3;
          const baseY = canvas.height * 0.85;
          const treeHeight = 40 + Math.sin(i) * 15;
          
          // Tree trunk
          ctx.fillStyle = '#8B4513';
          ctx.fillRect(x - 2, baseY, 4, 15);
          
          // Tree layers (pine shape)
          ctx.fillStyle = '#228B22';
          for (let layer = 0; layer < 3; layer++) {
            const layerY = baseY - 10 - layer * 12;
            const layerWidth = 20 - layer * 3;
            ctx.beginPath();
            ctx.moveTo(x, layerY - 15);
            ctx.lineTo(x - layerWidth/2, layerY);
            ctx.lineTo(x + layerWidth/2, layerY);
            ctx.fill();
          }
        }

        // Draw flying eagles
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 2; i++) {
          const x = canvas.width * 0.3 + i * canvas.width * 0.4 + Math.sin(time * 0.7 + i) * 100;
          const y = canvas.height * 0.25 + Math.cos(time * 0.5 + i) * 50;
          
          ctx.beginPath();
          ctx.moveTo(x - 12, y);
          ctx.quadraticCurveTo(x, y - 6, x + 12, y);
          ctx.moveTo(x - 8, y + 3);
          ctx.quadraticCurveTo(x, y - 3, x + 8, y + 3);
          ctx.stroke();
        }

        // Draw floating mist particles
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        for (let i = 0; i < 25; i++) {
          const x = (canvas.width / 25) * i + Math.sin(time * 2 + i) * 40;
          const y = canvas.height * 0.4 + Math.cos(time + i) * 80;
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw waterfall
        ctx.strokeStyle = 'rgba(173, 216, 230, 0.8)';
        ctx.lineWidth = 3;
        const waterfallX = canvas.width * 0.75;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(waterfallX + i * 2, canvas.height * 0.5);
          ctx.lineTo(waterfallX + i * 2 + Math.sin(time * 3 + i) * 2, canvas.height * 0.85);
          ctx.stroke();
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
      console.error('Mountain scene error:', error);
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-blue-100 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-500 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading Mountain Vista...</p>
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
        <p className="text-sm">🏔️ Mountain Vista - Breathe in the crisp mountain air</p>
      </div>
    </div>
  );
}