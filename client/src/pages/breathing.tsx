import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navigation from "@/components/navigation";
import MobileNav from "@/components/mobile-nav";
import BreathingExercise from "@/components/breathing-exercise";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Play, 
  Pause,
  Square,
  Timer,
  Zap,
  Wind,
  Target,
  TrendingUp,
  Calendar
} from "lucide-react";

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

export default function Breathing() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  
  const [selectedPattern, setSelectedPattern] = useState<string>("box");
  const [isActive, setIsActive] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(5); // minutes
  const [elapsedTime, setElapsedTime] = useState(0);

  // Breathing patterns
  const patterns: BreathingPattern[] = [
    {
      id: "box",
      name: "Box Breathing",
      description: "Equal counts for inhale, hold, exhale, hold",
      pattern: [4, 4, 4, 4], // inhale, hold, exhale, hold
      duration: 16,
      icon: Target,
      gradient: "from-teal-500 to-sage-500",
      benefits: ["Reduces stress", "Improves focus", "Calms nervous system"]
    },
    {
      id: "4-7-8",
      name: "4-7-8 Breathing",
      description: "Powerful technique for relaxation and sleep",
      pattern: [4, 7, 8, 0],
      duration: 19,
      icon: Heart,
      gradient: "from-lavender-500 to-coral-500",
      benefits: ["Promotes sleep", "Reduces anxiety", "Lowers heart rate"]
    },
    {
      id: "coherent",
      name: "Coherent Breathing",
      description: "Balanced breathing for heart rate variability",
      pattern: [5, 0, 5, 0],
      duration: 10,
      icon: Zap,
      gradient: "from-coral-500 to-lavender-500",
      benefits: ["Balances autonomic nervous system", "Improves HRV", "Enhances emotional regulation"]
    },
    {
      id: "energizing",
      name: "Energizing Breath",
      description: "Quick inhale, longer exhale for energy",
      pattern: [3, 0, 6, 0],
      duration: 9,
      icon: Wind,
      gradient: "from-sage-500 to-teal-500",
      benefits: ["Increases alertness", "Boosts energy", "Improves concentration"]
    }
  ];

  const currentPattern = patterns.find(p => p.id === selectedPattern) || patterns[0];

  // Session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setElapsedTime(prev => {
          if (prev >= sessionDuration * 60) {
            setIsActive(false);
            handleSessionComplete();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, sessionDuration]);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Create breathing exercise mutation
  const createExerciseMutation = useMutation({
    mutationFn: async (exerciseData: {
      duration: number;
      type: string;
      completed: boolean;
    }) => {
      return await apiRequest("POST", "/api/breathing", exerciseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/breathing"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Session Complete!",
        description: "Great job on completing your breathing exercise.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save exercise. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleStartSession = () => {
    setIsActive(true);
    setElapsedTime(0);
  };

  const handlePauseSession = () => {
    setIsActive(false);
  };

  const handleStopSession = () => {
    setIsActive(false);
    if (elapsedTime > 30) { // Only save sessions longer than 30 seconds
      createExerciseMutation.mutate({
        type: selectedPattern,
        duration: Math.floor(elapsedTime / 60),
        completed: elapsedTime >= sessionDuration * 60
      });
    }
    setElapsedTime(0);
  };

  const handleSessionComplete = () => {
    createExerciseMutation.mutate({
      type: selectedPattern,
      duration: sessionDuration,
      completed: true
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (elapsedTime / (sessionDuration * 60)) * 100;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <Navigation />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Guided Breathing Exercises
            </h1>
            <p className="text-xl text-gray-600">
              Follow visual cues to practice mindful breathing techniques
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
                      className={`cursor-pointer transition-all duration-300 ${
                        selectedPattern === pattern.id ? 'ring-2 ring-teal-500 shadow-lg' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedPattern(pattern.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${pattern.gradient} rounded-lg flex items-center justify-center`}>
                            <IconComponent className="text-white w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800">{pattern.name}</h3>
                            <p className="text-sm text-gray-600">{pattern.description}</p>
                          </div>
                        </div>
                        <div className="space-y-1">
                          {pattern.benefits.slice(0, 2).map((benefit, index) => (
                            <div key={index} className="flex items-center space-x-1">
                              <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                              <span className="text-xs text-gray-500">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Session Settings */}
              <Card className="mt-6">
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-800 mb-4">Session Settings</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600 block mb-2">Duration</label>
                      <select 
                        value={sessionDuration} 
                        onChange={(e) => setSessionDuration(Number(e.target.value))}
                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                        disabled={isActive}
                      >
                        <option value={2}>2 minutes</option>
                        <option value={5}>5 minutes</option>
                        <option value={10}>10 minutes</option>
                        <option value={15}>15 minutes</option>
                        <option value={20}>20 minutes</option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <div className="text-sm text-gray-600 mb-2">Pattern Details</div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>Inhale: {currentPattern.pattern[0]}s</div>
                        {currentPattern.pattern[1] > 0 && <div>Hold: {currentPattern.pattern[1]}s</div>}
                        <div>Exhale: {currentPattern.pattern[2]}s</div>
                        {currentPattern.pattern[3] > 0 && <div>Hold: {currentPattern.pattern[3]}s</div>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Breathing Exercise */}
            <div className="lg:col-span-3">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  {/* Breathing Exercise Component */}
                  <BreathingExercise 
                    pattern={currentPattern}
                    isActive={isActive}
                    onPhaseChange={() => {}}
                  />

                  {/* Session Controls */}
                  <div className="p-6 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{currentPattern.name}</h3>
                        <p className="text-gray-600">{currentPattern.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-800 timer-display">
                          {formatTime(elapsedTime)}
                        </div>
                        <div className="text-sm text-gray-600">
                          / {sessionDuration}:00
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                      <div 
                        className={`bg-gradient-to-r ${currentPattern.gradient} h-2 rounded-full transition-all duration-1000`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>

                    {/* Control Buttons */}
                    <div className="flex items-center justify-center space-x-4">
                      {!isActive ? (
                        <Button
                          onClick={handleStartSession}
                          className={`bg-gradient-to-r ${currentPattern.gradient} text-white px-8 py-3`}
                          disabled={createExerciseMutation.isPending}
                        >
                          <Play className="w-5 h-5 mr-2" />
                          {elapsedTime > 0 ? 'Resume' : 'Start'} Session
                        </Button>
                      ) : (
                        <Button
                          onClick={handlePauseSession}
                          variant="outline"
                          className="px-8 py-3"
                        >
                          <Pause className="w-5 h-5 mr-2" />
                          Pause
                        </Button>
                      )}
                      
                      {elapsedTime > 0 && (
                        <Button
                          onClick={handleStopSession}
                          variant="outline"
                          className="px-6 py-3"
                          disabled={createExerciseMutation.isPending}
                        >
                          <Square className="w-5 h-5 mr-2" />
                          End Session
                        </Button>
                      )}
                    </div>

                    {createExerciseMutation.isPending && (
                      <div className="text-center mt-4">
                        <div className="text-sm text-gray-600">Saving your session...</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Benefits & Tips */}
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="w-5 h-5 mr-2 text-coral-500" />
                      Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {currentPattern.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                          <span className="text-sm text-gray-600">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="w-5 h-5 mr-2 text-sage-500" />
                      Tips for Success
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-sage-500 rounded-full mt-2"></div>
                        <p>Find a comfortable seated position</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-lavender-500 rounded-full mt-2"></div>
                        <p>Breathe through your nose when possible</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-coral-500 rounded-full mt-2"></div>
                        <p>Focus on the visual guide and count</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                        <p>Practice regularly for best results</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
