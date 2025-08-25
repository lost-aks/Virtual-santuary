import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navigation from "@/components/navigation";
import MobileNav from "@/components/mobile-nav";
import MoodTracker from "@/components/mood-tracker";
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
  Calendar
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // User stats query
  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/user/stats"],
    retry: false,
  });

  // Recent meditation sessions
  const { data: recentSessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ["/api/meditation"],
    retry: false,
  });

  // User challenges
  const { data: userChallenges, isLoading: challengesLoading } = useQuery({
    queryKey: ["/api/user/challenges"],
    retry: false,
  });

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

  const environments = [
    {
      id: "forest",
      name: "Forest Sanctuary",
      description: "Find peace among ancient trees and gentle forest sounds",
      icon: Leaf,
      gradient: "from-sage-500 to-sage-600",
      duration: "15 min session",
      href: "/environments?env=forest"
    },
    {
      id: "beach",
      name: "Ocean Retreat", 
      description: "Let the rhythmic waves wash away your stress",
      icon: Waves,
      gradient: "from-teal-500 to-teal-600",
      duration: "20 min session",
      href: "/environments?env=beach"
    },
    {
      id: "mountain",
      name: "Mountain Peak",
      description: "Rise above it all with breathtaking mountain views",
      icon: Mountain,
      gradient: "from-lavender-500 to-lavender-600",
      duration: "25 min session",
      href: "/environments?env=mountain"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <Navigation />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Welcome back to your sanctuary
            </h1>
            <p className="text-xl text-gray-600">
              Take a moment to breathe and center yourself
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Target className="text-white w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">
                      {statsLoading ? "..." : userStats?.totalSessions || 0}
                    </div>
                    <div className="text-sm text-gray-600">Total Sessions</div>
                  </div>
                </div>
                <div className="text-sm text-sage-600 font-medium">Keep up the great work!</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-lavender-500 to-coral-500 rounded-xl flex items-center justify-center">
                    <Clock className="text-white w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">
                      {statsLoading ? "..." : userStats?.totalMinutes || 0}
                    </div>
                    <div className="text-sm text-gray-600">Minutes Practiced</div>
                  </div>
                </div>
                <div className="text-sm text-lavender-600 font-medium">Time well invested</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-sage-500 rounded-xl flex items-center justify-center">
                    <Trophy className="text-white w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">
                      {statsLoading ? "..." : userStats?.currentStreak || 0}
                    </div>
                    <div className="text-sm text-gray-600">Day Streak</div>
                  </div>
                </div>
                <div className="text-sm text-teal-600 font-medium">
                  {(userStats?.currentStreak || 0) > 0 ? "Amazing consistency!" : "Start your streak today!"}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Environment Selection */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Choose Your Sanctuary</h2>
                  <Link href="/environments">
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {environments.map((env) => {
                    const IconComponent = env.icon;
                    return (
                      <Card key={env.id} className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        <CardContent className="p-6">
                          <div className={`w-12 h-12 bg-gradient-to-br ${env.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <IconComponent className="text-white w-6 h-6" />
                          </div>
                          <h3 className="font-semibold text-gray-800 mb-2">{env.name}</h3>
                          <p className="text-sm text-gray-600 mb-4">{env.description}</p>
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-xs">
                              {env.duration}
                            </Badge>
                            <Link href={env.href}>
                              <Button size="sm" className="bg-gradient-to-r from-teal-500 to-sage-500 text-white">
                                Enter <Play className="ml-1 w-3 h-3" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>

              {/* Mood Tracker */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Wellness Journey</h2>
                <MoodTracker />
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-teal-600" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/breathing">
                    <Button className="w-full justify-start" variant="outline">
                      <div className="w-8 h-8 bg-gradient-to-br from-coral-500 to-lavender-500 rounded-lg flex items-center justify-center mr-3">
                        <Calendar className="text-white w-4 h-4" />
                      </div>
                      Start Breathing Exercise
                    </Button>
                  </Link>
                  
                  <Link href="/progress">
                    <Button className="w-full justify-start" variant="outline">
                      <div className="w-8 h-8 bg-gradient-to-br from-sage-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                        <TrendingUp className="text-white w-4 h-4" />
                      </div>
                      View Progress
                    </Button>
                  </Link>
                  
                  <Link href="/community">
                    <Button className="w-full justify-start" variant="outline">
                      <div className="w-8 h-8 bg-gradient-to-br from-lavender-500 to-coral-500 rounded-lg flex items-center justify-center mr-3">
                        <Target className="text-white w-4 h-4" />
                      </div>
                      Join Community
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Active Challenges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-coral-500" />
                    Active Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {challengesLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userChallenges?.slice(0, 3).map((userChallenge: any) => (
                        <div key={userChallenge.id} className="border border-gray-100 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-800 text-sm">
                              {userChallenge.challenge?.name || "Challenge"}
                            </h4>
                            <span className="text-xs text-sage-600 font-medium">
                              {userChallenge.progress}/{userChallenge.challenge?.target || 0}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div 
                              className="bg-gradient-to-r from-sage-500 to-teal-500 h-2 rounded-full" 
                              style={{ 
                                width: `${Math.min((userChallenge.progress / (userChallenge.challenge?.target || 1)) * 100, 100)}%` 
                              }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {userChallenge.completed ? "Completed!" : "In progress"}
                          </div>
                        </div>
                      )) || (
                        <div className="text-center py-4 text-gray-500">
                          No active challenges
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-lavender-500" />
                    Recent Sessions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {sessionsLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentSessions?.slice(0, 3).map((session: any) => (
                        <div key={session.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-sage-400 rounded-lg flex items-center justify-center">
                            {session.environment === 'forest' && <Leaf className="text-white w-5 h-5" />}
                            {session.environment === 'beach' && <Waves className="text-white w-5 h-5" />}
                            {session.environment === 'mountain' && <Mountain className="text-white w-5 h-5" />}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-800 text-sm capitalize">
                              {session.environment} Meditation
                            </div>
                            <div className="text-xs text-gray-500">
                              {session.duration} minutes • {new Date(session.date).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      )) || (
                        <div className="text-center py-4 text-gray-500 text-sm">
                          No recent sessions
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
