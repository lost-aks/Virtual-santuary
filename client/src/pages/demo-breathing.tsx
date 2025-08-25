import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import DemoNavigation from "@/components/demo-navigation";
import DemoMobileNav from "@/components/demo-mobile-nav";
import DemoBreathingExercise from "@/components/demo-breathing-exercise";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Heart, Play, Pause, Square, Timer, Zap, Wind, Target, TrendingUp, Calendar } from "lucide-react";

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  pattern: number[];
  duration: number;
  icon: any;
  gradient: string;
  benefits: string[];
}

export default function DemoBreathing() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedPattern, setSelectedPattern] = useState<string>("box");
  const [isActive, setIsActive] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(5); // minutes
  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentPhase, setCurrentPhase] = useState("Ready");

  // Breathing patterns
  const patterns: BreathingPattern[] = [
    {
      id: "box",
      name: "Box Breathing",
      description: "Equal counts for inhale, hold, exhale, hold",
      pattern: [4, 4, 4, 4],
      duration: 16,
      icon: Square,
      gradient: "blue-purple",
      benefits: ["Reduces stress", "Improves focus", "Calms nervous system"]
    },
    {
      id: "relaxing",
      name: "4-7-8 Relaxing",
      description: "Extended exhale for deep relaxation",
      pattern: [4, 7, 8, 0],
      duration: 19,
      icon: Heart,
      gradient: "green-teal",
      benefits: ["Promotes sleep", "Reduces anxiety", "Deep relaxation"]
    },
    {
      id: "energizing",
      name: "Energizing Breath",
      description: "Quick rhythm to boost energy",
      pattern: [3, 1, 3, 1],
      duration: 8,
      icon: Zap,
      gradient: "purple-pink",
      benefits: ["Increases energy", "Improves alertness", "Boosts mood"]
    }
  ];

  const currentPattern = patterns.find(p => p.id === selectedPattern) || patterns[0];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive) {
      interval = setInterval(() => {
        setElapsedTime(prev => {
          const newTime = prev + 1;
          if (newTime >= sessionDuration * 60) {
            setIsActive(false);
            handleSessionComplete();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, sessionDuration]);

  // Create breathing exercise session
  const createBreathingSession = useMutation({
    mutationFn: async (data: { 
      patternType: string; 
      duration: number; 
      sessionType: string; 
    }) => {
      return apiRequest("/api/demo/breathing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Session Completed!",
        description: `Great job completing your ${currentPattern.name} session!`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/demo/breathing"] });
      queryClient.invalidateQueries({ queryKey: ["/api/demo/stats"] });
    },
    onError: (error) => {
      console.error("Error saving breathing session:", error);
    },
  });

  const handleSessionComplete = () => {
    createBreathingSession.mutate({
      patternType: currentPattern.name,
      duration: Math.floor(elapsedTime / 60),
      sessionType: "breathing_exercise",
    });
  };

  const handleStart = () => {
    setIsActive(true);
    setElapsedTime(0);
    setCurrentPhase("Breathe In");
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleStop = () => {
    setIsActive(false);
    setElapsedTime(0);
    setCurrentPhase("Ready");
    
    if (elapsedTime > 30) { // Only save if practiced for more than 30 seconds
      handleSessionComplete();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (elapsedTime / (sessionDuration * 60)) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <DemoNavigation />
      <DemoMobileNav />
      
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-medium">
            Demo Mode - Try breathing exercises with full functionality!
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Breathing Exercises
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Practice guided breathing exercises to reduce stress, improve focus, and enhance your well-being.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Pattern Selection */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Breathing Patterns</h2>
            <div className="space-y-4">
              {patterns.map((pattern) => {
                const IconComponent = pattern.icon;
                return (
                  <Card 
                    key={pattern.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedPattern === pattern.id 
                        ? 'ring-2 ring-teal-500 shadow-lg' 
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => !isActive && setSelectedPattern(pattern.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r ${
                          pattern.gradient === 'blue-purple' ? 'from-blue-500 to-purple-600' :
                          pattern.gradient === 'green-teal' ? 'from-green-500 to-teal-600' :
                          'from-purple-500 to-pink-600'
                        }`}>
                          <IconComponent className="text-white h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-800 mb-1">{pattern.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{pattern.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {pattern.pattern.map((count, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {count}s
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Session Settings */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Session Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Duration: {sessionDuration} minutes
                  </label>
                  <div className="flex gap-2">
                    {[3, 5, 10, 15].map((duration) => (
                      <Button
                        key={duration}
                        variant={sessionDuration === duration ? "default" : "outline"}
                        size="sm"
                        onClick={() => !isActive && setSessionDuration(duration)}
                        disabled={isActive}
                      >
                        {duration}m
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Exercise Area */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                {/* Breathing Exercise Visualization */}
                <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
                  <DemoBreathingExercise
                    pattern={currentPattern}
                    isActive={isActive}
                    onPhaseChange={setCurrentPhase}
                  />
                </div>

                {/* Controls */}
                <div className="p-6 bg-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{currentPattern.name}</h3>
                      <p className="text-gray-600">{currentPattern.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">{formatTime(elapsedTime)}</div>
                      <div className="text-sm text-gray-600">
                        {formatTime(sessionDuration * 60)} session
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div 
                      className="bg-gradient-to-r from-teal-500 to-sage-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-center gap-4">
                    {!isActive ? (
                      <Button
                        onClick={handleStart}
                        className="bg-gradient-to-r from-teal-500 to-sage-500 text-white px-8 py-3 text-lg"
                      >
                        <Play className="h-5 w-5 mr-2" />
                        Start Exercise
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={handlePause}
                          variant="outline"
                          className="px-6 py-3"
                        >
                          <Pause className="h-5 w-5 mr-2" />
                          Pause
                        </Button>
                        <Button
                          onClick={handleStop}
                          variant="destructive"
                          className="px-6 py-3"
                        >
                          <Square className="h-5 w-5 mr-2" />
                          Stop
                        </Button>
                      </>
                    )}
                  </div>

                  {/* Current Phase Display */}
                  <div className="text-center mt-4">
                    <div className="text-lg font-medium text-gray-700">
                      Current Phase: <span className="text-teal-600">{currentPhase}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Benefits of {currentPattern.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentPattern.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}