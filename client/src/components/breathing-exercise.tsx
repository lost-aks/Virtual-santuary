import { useState, useEffect } from "react";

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

export default function BreathingExercise({ pattern, isActive, onPhaseChange }: BreathingExerciseProps) {
  const [currentPhase, setCurrentPhase] = useState(0); // 0: inhale, 1: hold1, 2: exhale, 3: hold2
  const [phaseTime, setPhaseTime] = useState(0);
  const [scale, setScale] = useState(1);

  const phases = ['Breathe In', 'Hold', 'Breathe Out', 'Hold'];
  const phaseInstructions = [
    'Slowly inhale through your nose',
    'Hold your breath gently',
    'Slowly exhale through your mouth',
    'Hold and relax'
  ];

  useEffect(() => {
    if (!isActive) {
      setCurrentPhase(0);
      setPhaseTime(0);
      setScale(1);
      return;
    }

    const interval = setInterval(() => {
      setPhaseTime(prev => {
        const currentPhaseDuration = pattern.pattern[currentPhase];
        
        if (prev >= currentPhaseDuration) {
          // Move to next phase
          setCurrentPhase(prevPhase => {
            const nextPhase = (prevPhase + 1) % pattern.pattern.length;
            onPhaseChange(phases[nextPhase]);
            return nextPhase;
          });
          return 0;
        }
        
        return prev + 0.1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, currentPhase, pattern.pattern, onPhaseChange]);

  // Update scale based on current phase and progress
  useEffect(() => {
    const currentPhaseDuration = pattern.pattern[currentPhase];
    const progress = phaseTime / currentPhaseDuration;
    
    switch (currentPhase) {
      case 0: // Inhale
        setScale(1 + progress * 0.4); // Scale from 1 to 1.4
        break;
      case 1: // Hold (after inhale)
        setScale(1.4); // Stay large
        break;
      case 2: // Exhale
        setScale(1.4 - progress * 0.4); // Scale from 1.4 to 1
        break;
      case 3: // Hold (after exhale)
        setScale(1); // Stay small
        break;
      default:
        setScale(1);
    }
  }, [currentPhase, phaseTime, pattern.pattern]);

  const currentPhaseDuration = pattern.pattern[currentPhase];
  const progress = currentPhaseDuration > 0 ? (phaseTime / currentPhaseDuration) * 100 : 0;

  return (
    <div className="relative aspect-video bg-gradient-to-br from-teal-50 to-sage-50 flex items-center justify-center overflow-hidden">
      {/* Background gradient animation */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${pattern.gradient} opacity-10 transition-opacity duration-1000`}
        style={{ 
          opacity: isActive ? (0.1 + (scale - 1) * 0.2) : 0.05 
        }}
      />

      {/* Breathing circle */}
      <div className="relative">
        {/* Outer glow ring */}
        <div 
          className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/30 to-sage-400/30 blur-lg transition-all duration-300"
          style={{
            transform: `scale(${scale * 1.2})`,
            opacity: isActive ? 0.8 : 0.3
          }}
        />
        
        {/* Main breathing circle */}
        <div 
          className={`w-64 h-64 rounded-full bg-gradient-to-br ${pattern.gradient} flex items-center justify-center shadow-2xl transition-all duration-300 breathing-circle ${
            currentPhase === 0 ? 'inhaling' : currentPhase === 2 ? 'exhaling' : ''
          }`}
          style={{
            transform: `scale(${scale})`,
            boxShadow: `0 0 ${20 + scale * 30}px rgba(20, 184, 166, ${0.3 + scale * 0.2})`
          }}
        >
          {/* Inner content */}
          <div className="w-32 h-32 rounded-full bg-white/30 flex flex-col items-center justify-center text-white backdrop-blur-sm">
            <div className="text-lg font-semibold mb-1">
              {phases[currentPhase]}
            </div>
            {isActive && (
              <div className="text-sm opacity-80">
                {Math.ceil(currentPhaseDuration - phaseTime)}s
              </div>
            )}
          </div>
        </div>

        {/* Progress ring */}
        <svg 
          className="absolute inset-0 w-64 h-64 -rotate-90"
          style={{ transform: 'rotate(-90deg) scale(1.1)' }}
        >
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 120}`}
            strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
            className="progress-ring transition-all duration-100"
          />
        </svg>
      </div>

      {/* Phase instruction */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="bg-white/90 backdrop-blur-md rounded-xl px-6 py-3 shadow-lg">
          <div className="text-gray-800 font-medium mb-1">
            {phases[currentPhase]}
          </div>
          <div className="text-sm text-gray-600">
            {phaseInstructions[currentPhase]}
          </div>
        </div>
      </div>

      {/* Pattern info */}
      <div className="absolute top-4 left-4">
        <div className="bg-white/90 backdrop-blur-md rounded-lg px-3 py-2 shadow-lg">
          <div className="text-sm font-medium text-gray-800">
            {pattern.name}
          </div>
          <div className="text-xs text-gray-600">
            {pattern.pattern.join('-')} pattern
          </div>
        </div>
      </div>

      {/* Cycle counter */}
      <div className="absolute top-4 right-4">
        <div className="bg-white/90 backdrop-blur-md rounded-lg px-3 py-2 shadow-lg">
          <div className="text-sm font-medium text-gray-800">
            {isActive ? 'Active' : 'Paused'}
          </div>
          <div className="text-xs text-gray-600">
            {Math.ceil(currentPhaseDuration - phaseTime)}s remaining
          </div>
        </div>
      </div>

      {/* Floating particles */}
      {isActive && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/40 rounded-full animate-float"
              style={{
                left: `${20 + i * 10}%`,
                top: `${30 + (i % 2) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
