import { useState, useEffect, useRef } from 'react';

interface BreathingPattern {
  id: string;
  name: string;
  pattern: number[];
  duration: number;
  gradient: string;
}

interface BreathingExerciseProps {
  pattern: BreathingPattern;
  isActive: boolean;
  onPhaseChange: (phase: string) => void;
}

export default function DemoBreathingExercise({ pattern, isActive, onPhaseChange }: BreathingExerciseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);

  const phases = ['Breathe In', 'Hold', 'Breathe Out', 'Hold'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let startTime = Date.now();
    let phaseStartTime = Date.now();

    const animate = () => {
      const now = Date.now();
      
      if (isActive) {
        const elapsed = (now - phaseStartTime) / 1000;
        const phaseDuration = pattern.pattern[currentPhase];
        const progress = Math.min(elapsed / phaseDuration, 1);
        
        setPhaseProgress(progress);
        
        if (progress >= 1) {
          const nextPhase = (currentPhase + 1) % pattern.pattern.length;
          setCurrentPhase(nextPhase);
          phaseStartTime = now;
          
          if (nextPhase === 0) {
            setCycleCount(prev => prev + 1);
          }
          
          onPhaseChange(phases[nextPhase] || phases[0]);
        }
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
      );
      
      if (pattern.gradient === 'blue-purple') {
        gradient.addColorStop(0, isActive ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)');
        gradient.addColorStop(1, isActive ? 'rgba(147, 51, 234, 0.1)' : 'rgba(147, 51, 234, 0.05)');
      } else if (pattern.gradient === 'green-teal') {
        gradient.addColorStop(0, isActive ? 'rgba(34, 197, 94, 0.1)' : 'rgba(34, 197, 94, 0.05)');
        gradient.addColorStop(1, isActive ? 'rgba(20, 184, 166, 0.1)' : 'rgba(20, 184, 166, 0.05)');
      } else {
        gradient.addColorStop(0, isActive ? 'rgba(168, 85, 247, 0.1)' : 'rgba(168, 85, 247, 0.05)');
        gradient.addColorStop(1, isActive ? 'rgba(236, 72, 153, 0.1)' : 'rgba(236, 72, 153, 0.05)');
      }
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Calculate breathing circle properties
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const baseRadius = Math.min(canvas.width, canvas.height) * 0.15;
      
      let radius = baseRadius;
      let opacity = 0.3;
      
      if (isActive) {
        const phase = phases[currentPhase];
        
        if (phase === 'Breathe In') {
          radius = baseRadius + (baseRadius * 0.8 * phaseProgress);
          opacity = 0.3 + (0.4 * phaseProgress);
        } else if (phase === 'Breathe Out') {
          radius = baseRadius + (baseRadius * 0.8 * (1 - phaseProgress));
          opacity = 0.7 - (0.4 * phaseProgress);
        } else {
          radius = baseRadius + (baseRadius * 0.8);
          opacity = 0.7;
        }
      }

      // Draw main breathing circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      
      if (pattern.gradient === 'blue-purple') {
        ctx.fillStyle = `rgba(59, 130, 246, ${opacity})`;
      } else if (pattern.gradient === 'green-teal') {
        ctx.fillStyle = `rgba(34, 197, 94, ${opacity})`;
      } else {
        ctx.fillStyle = `rgba(168, 85, 247, ${opacity})`;
      }
      
      ctx.fill();

      // Draw pulse rings
      if (isActive) {
        for (let i = 0; i < 3; i++) {
          const pulseRadius = radius + (i + 1) * 20;
          const pulseOpacity = Math.max(0, opacity - (i + 1) * 0.1);
          
          ctx.beginPath();
          ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = pattern.gradient === 'blue-purple' 
            ? `rgba(59, 130, 246, ${pulseOpacity * 0.5})`
            : pattern.gradient === 'green-teal'
            ? `rgba(34, 197, 94, ${pulseOpacity * 0.5})`
            : `rgba(168, 85, 247, ${pulseOpacity * 0.5})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Draw floating particles
      const time = (now - startTime) * 0.001;
      ctx.fillStyle = `rgba(255, 255, 255, ${isActive ? 0.6 : 0.3})`;
      
      for (let i = 0; i < 15; i++) {
        const angle = (i / 15) * Math.PI * 2 + time * 0.5;
        const distance = baseRadius * 2 + Math.sin(time + i) * 30;
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;
        
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, pattern, currentPhase, phaseProgress, onPhaseChange]);

  // Reset when pattern changes
  useEffect(() => {
    setCurrentPhase(0);
    setPhaseProgress(0);
    setCycleCount(0);
  }, [pattern.id]);

  return (
    <div className="relative w-full h-full min-h-[400px] flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ display: 'block' }}
      />
      
      {/* Overlay Content */}
      <div className="relative z-10 text-center text-white">
        <div className="mb-4">
          <h3 className="text-2xl font-semibold mb-2 drop-shadow-lg">
            {phases[currentPhase] || 'Ready'}
          </h3>
          
          {isActive && (
            <div className="text-lg font-medium drop-shadow">
              {Math.ceil((1 - phaseProgress) * pattern.pattern[currentPhase])}s
            </div>
          )}
        </div>
        
        {isActive && (
          <div className="text-sm opacity-90 drop-shadow">
            Cycle {cycleCount + 1}
          </div>
        )}
        
        {!isActive && (
          <div className="text-sm opacity-75 drop-shadow max-w-xs">
            Click start to begin your breathing exercise
          </div>
        )}
      </div>
    </div>
  );
}