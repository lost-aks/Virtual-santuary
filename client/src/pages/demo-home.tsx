import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import DemoNavigation from "@/components/demo-navigation";
import DemoMobileNav from "@/components/demo-mobile-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Waves, 
  Mountain, 
  Play, 
  Clock, 
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  AlertCircle
} from "lucide-react";
import { Link } from "wouter";

export default function DemoHome() {
  const { toast } = useToast();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize demo user on component mount
  useEffect(() => {
    const initDemo = async () => {
      try {
        await fetch("/api/demo/init");
        setIsInitialized(true);
        toast({
          title: "Demo Mode Active",
          description: "You can now test all features without authentication.",
        });
      } catch (error) {
        console.error("Demo initialization failed:", error);
        toast({
          title: "Demo Error",
          description: "Failed to initialize demo mode.",
          variant: "destructive",
        });
      }
    };
    initDemo();
  }, [toast]);

  // Demo user stats query
  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/demo/stats"],
    retry: false,
    enabled: isInitialized,
  });

  // Demo meditation sessions
  const { data: recentSessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ["/api/demo/meditation"],
    retry: false,
    enabled: isInitialized,
  });

  // Demo mood entries
  const { data: moodEntries, isLoading: moodLoading } = useQuery({
    queryKey: ["/api/demo/mood"],
    retry: false,
    enabled: isInitialized,
  });

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing demo mode...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <DemoNavigation />
      <DemoMobileNav />
      
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-medium">
            Demo Mode - All features are functional! Try mood tracking, 3D environments, and more.
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to Your Wellness Sanctuary
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience immersive 3D environments and track your mental wellness journey in demo mode.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-teal-500 to-teal-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-100 text-sm">Total Sessions</p>
                  <p className="text-2xl font-bold">{userStats?.totalSessions || 0}</p>
                </div>
                <Play className="h-8 w-8 text-teal-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-sage-500 to-sage-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sage-100 text-sm">Minutes Practiced</p>
                  <p className="text-2xl font-bold">{userStats?.totalMinutes || 0}</p>
                </div>
                <Clock className="h-8 w-8 text-sage-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold">{userStats?.currentStreak || 0} days</p>
                </div>
                <Trophy className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Mood Score</p>
                  <p className="text-2xl font-bold">
                    {moodEntries?.length > 0 
                      ? Math.round(moodEntries[moodEntries.length - 1]?.mood || 0)
                      : "--"}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
            <Link href="/demo/environments">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Leaf className="text-white h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">3D Environments</h3>
                <p className="text-gray-600">Immerse yourself in peaceful virtual spaces</p>
              </CardContent>
            </Link>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
            <Link href="/demo/breathing">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Waves className="text-white h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Breathing Exercises</h3>
                <p className="text-gray-600">Guided breathing with visual cues</p>
              </CardContent>
            </Link>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
            <Link href="/demo/community">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Mountain className="text-white h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Community</h3>
                <p className="text-gray-600">Connect with others on similar journeys</p>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Mood Tracking Quick Access */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Quick Mood Check-in
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">How are you feeling today?</p>
            <Link href="/demo/progress">
              <Button className="bg-gradient-to-r from-teal-500 to-sage-500 text-white">
                Track Your Mood
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              {sessionsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-500"></div>
                </div>
              ) : recentSessions?.length > 0 ? (
                <div className="space-y-3">
                  {recentSessions.slice(0, 3).map((session: any) => (
                    <div key={session.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{session.environment}</p>
                        <p className="text-sm text-gray-600">{session.duration} minutes</p>
                      </div>
                      <Badge variant="secondary">{session.sessionType}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  Start your first session to see activity here
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <p className="font-medium">Explore 3D Environments</p>
                    <p className="text-sm text-gray-600">Visit the forest, beach, or mountain scenes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-sage-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <p className="font-medium">Track Your Mood</p>
                    <p className="text-sm text-gray-600">Daily mood tracking with visual progress</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <p className="font-medium">Practice Breathing</p>
                    <p className="text-sm text-gray-600">Guided exercises with breathing patterns</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}