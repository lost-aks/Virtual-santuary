import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import DemoNavigation from "@/components/demo-navigation";
import DemoMobileNav from "@/components/demo-mobile-nav";
import SimpleForestScene from "@/components/simple-forest-scene";
import SimpleBeachScene from "@/components/simple-beach-scene";
import SimpleMountainScene from "@/components/simple-mountain-scene";
import VRIntegration from "@/components/vr-integration";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Waves, 
  Mountain, 
  Play, 
  Pause,
  Square,
  Volume2,
  VolumeX,
  Settings,
  Timer,
  Headphones
} from "lucide-react";
import { useLocation } from "wouter";

export default function Environments() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [location] = useLocation();
  
  // Parse environment from URL
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const initialEnv = urlParams.get('env') || 'forest';
  
  const [selectedEnvironment, setSelectedEnvironment] = useState(initialEnv);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [duration, setDuration] = useState(15); // Default 15 minutes

  // Session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setSessionTime(prev => {
          if (prev >= duration * 60) {
            setIsPlaying(false);
            handleSessionComplete();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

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

  // Create meditation session mutation
  const createSessionMutation = useMutation({
    mutationFn: async (sessionData: {
      environment: string;
      duration: number;
      completed: boolean;
    }) => {
      return await apiRequest("POST", "/api/meditation", sessionData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meditation"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Session Complete!",
        description: "Great job on completing your meditation session.",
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
        description: "Failed to save session. Please try again.",
        variant: "destructive",
      });
    },
  });

  const environments = [
    {
      id: "forest",
      name: "Forest Sanctuary",
      description: "Find peace among ancient trees and gentle forest sounds",
      icon: Leaf,
      gradient: "from-sage-500 to-sage-600",
      colors: "bg-gradient-to-br from-green-100 to-green-200",
      soundscape: "Birds chirping, leaves rustling, gentle wind"
    },
    {
      id: "beach",
      name: "Ocean Retreat",
      description: "Let the rhythmic waves wash away your stress",
      icon: Waves,
      gradient: "from-teal-500 to-teal-600",
      colors: "bg-gradient-to-br from-blue-100 to-cyan-200",
      soundscape: "Ocean waves, seagulls, gentle breeze"
    },
    {
      id: "mountain",
      name: "Mountain Peak",
      description: "Rise above it all with breathtaking mountain views",
      icon: Mountain,
      gradient: "from-lavender-500 to-lavender-600",
      colors: "bg-gradient-to-br from-purple-100 to-indigo-200",
      soundscape: "Wind through peaks, distant birds, serene silence"
    }
  ];

  const currentEnv = environments.find(env => env.id === selectedEnvironment) || environments[0];
  
  const handleStartSession = () => {
    setIsPlaying(true);
    setSessionTime(0);
  };

  const handlePauseSession = () => {
    setIsPlaying(false);
  };

  const handleStopSession = () => {
    setIsPlaying(false);
    if (sessionTime > 60) { // Only save sessions longer than 1 minute
      createSessionMutation.mutate({
        environment: selectedEnvironment,
        duration: Math.floor(sessionTime / 60),
        completed: sessionTime >= duration * 60
      });
    }
    setSessionTime(0);
  };

  const handleSessionComplete = () => {
    createSessionMutation.mutate({
      environment: selectedEnvironment,
      duration: duration,
      completed: true
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (sessionTime / (duration * 60)) * 100;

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
              Immersive Environments
            </h1>
            <p className="text-xl text-gray-600">
              Choose your sanctuary and begin your meditation journey
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Environment Selection */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Environments</h2>
              <div className="space-y-4">
                {environments.map((env) => {
                  const IconComponent = env.icon;
                  return (
                    <Card 
                      key={env.id} 
                      className={`cursor-pointer transition-all duration-300 ${
                        selectedEnvironment === env.id ? 'ring-2 ring-teal-500 shadow-lg' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedEnvironment(env.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${env.gradient} rounded-lg flex items-center justify-center`}>
                            <IconComponent className="text-white w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-800">{env.name}</h3>
                            <p className="text-sm text-gray-600">{env.description}</p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center space-x-2">
                          <Headphones className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500">{env.soundscape}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Session Controls */}
              <Card className="mt-6">
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-800 mb-4">Session Settings</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600 block mb-2">Duration</label>
                      <select 
                        value={duration} 
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                        disabled={isPlaying}
                      >
                        <option value={5}>5 minutes</option>
                        <option value={10}>10 minutes</option>
                        <option value={15}>15 minutes</option>
                        <option value={20}>20 minutes</option>
                        <option value={30}>30 minutes</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Background Audio</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsMuted(!isMuted)}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Environment View */}
            <div className="lg:col-span-3">
              <VRIntegration environmentName={currentEnv.name}>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    {/* 3D Scene Container */}
                    <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
                      {selectedEnvironment === 'forest' && <SimpleForestScene />}
                      {selectedEnvironment === 'beach' && <SimpleBeachScene />}
                      {selectedEnvironment === 'mountain' && <SimpleMountainScene />}
                    
                    {/* Overlay Controls */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">{currentEnv.name}</h3>
                        <p className="text-white/80 mb-4">{currentEnv.description}</p>
                        <Badge variant="secondary" className="bg-white/20 text-white">
                          Immersive 3D Environment
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Session Controls */}
                  <div className="p-6 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{currentEnv.name}</h3>
                        <p className="text-gray-600">{currentEnv.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-800">
                          {formatTime(sessionTime)}
                        </div>
                        <div className="text-sm text-gray-600">
                          / {duration}:00
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                      <div 
                        className={`bg-gradient-to-r ${currentEnv.gradient} h-2 rounded-full transition-all duration-1000`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>

                    {/* Control Buttons */}
                    <div className="flex items-center justify-center space-x-4">
                      {!isPlaying ? (
                        <Button
                          onClick={handleStartSession}
                          className={`bg-gradient-to-r ${currentEnv.gradient} text-white px-8 py-3`}
                          disabled={createSessionMutation.isPending}
                        >
                          <Play className="w-5 h-5 mr-2" />
                          {sessionTime > 0 ? 'Resume' : 'Start'} Session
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
                      
                      {sessionTime > 0 && (
                        <Button
                          onClick={handleStopSession}
                          variant="outline"
                          className="px-6 py-3"
                          disabled={createSessionMutation.isPending}
                        >
                          <Square className="w-5 h-5 mr-2" />
                          End Session
                        </Button>
                      )}
                    </div>

                    {createSessionMutation.isPending && (
                      <div className="text-center mt-4">
                        <div className="text-sm text-gray-600">Saving your session...</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Session Tips */}
              <Card className="mt-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Meditation Tips</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                      <p>Find a comfortable seated position and close your eyes</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-sage-500 rounded-full mt-2"></div>
                      <p>Focus on your breathing and let thoughts pass naturally</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-lavender-500 rounded-full mt-2"></div>
                      <p>Use headphones for the best immersive experience</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-coral-500 rounded-full mt-2"></div>
                      <p>Don't worry if your mind wanders - gently return focus</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              </VRIntegration>
            </div>
          </div>
        </div>
      </main>

      <DemoMobileNav />
    </div>
  );
}
