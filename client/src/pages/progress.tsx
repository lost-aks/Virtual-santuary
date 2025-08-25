import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navigation from "@/components/navigation";
import MobileNav from "@/components/mobile-nav";
import MoodTracker from "@/components/mood-tracker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  Clock,
  Leaf,
  Waves,
  Mountain,
  Trophy,
  Star,
  CheckCircle
} from "lucide-react";

export default function Progress() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // User stats query
  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/user/stats"],
    retry: false,
  });

  // Meditation sessions
  const { data: sessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ["/api/meditation"],
    retry: false,
  });

  // Breathing exercises
  const { data: breathingExercises, isLoading: breathingLoading } = useQuery({
    queryKey: ["/api/breathing"],
    retry: false,
  });

  // User achievements
  const { data: achievements, isLoading: achievementsLoading } = useQuery({
    queryKey: ["/api/user/achievements"],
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

  // Calculate environment stats
  const environmentStats = sessions?.reduce((acc: any, session: any) => {
    acc[session.environment] = (acc[session.environment] || 0) + 1;
    return acc;
  }, {}) || {};

  const totalSessions = sessions?.length || 0;
  const totalBreathingExercises = breathingExercises?.length || 0;

  // Calculate weekly activity
  const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const daySessionsCount = sessions?.filter((session: any) => {
      const sessionDate = new Date(session.date);
      return sessionDate.toDateString() === date.toDateString();
    }).length || 0;
    
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      sessions: daySessionsCount,
      date: date.toDateString()
    };
  });

  const maxWeeklySessions = Math.max(...weeklyActivity.map(day => day.sessions), 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <Navigation />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Your Wellness Progress
            </h1>
            <p className="text-xl text-gray-600">
              Track your journey to better mental health and mindfulness
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Target className="text-white w-6 h-6" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {statsLoading ? "..." : userStats?.totalSessions || 0}
                </div>
                <div className="text-sm text-gray-600">Total Sessions</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-lavender-500 to-coral-500 rounded-xl flex items-center justify-center">
                    <Clock className="text-white w-6 h-6" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {statsLoading ? "..." : userStats?.totalMinutes || 0}
                </div>
                <div className="text-sm text-gray-600">Minutes Practiced</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-sage-500 rounded-xl flex items-center justify-center">
                    <Trophy className="text-white w-6 h-6" />
                  </div>
                  <Calendar className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {statsLoading ? "..." : userStats?.currentStreak || 0}
                </div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-coral-500 to-lavender-500 rounded-xl flex items-center justify-center">
                    <Award className="text-white w-6 h-6" />
                  </div>
                  <Star className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {achievementsLoading ? "..." : achievements?.length || 0}
                </div>
                <div className="text-sm text-gray-600">Achievements</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Weekly Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-teal-600" />
                    Weekly Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between space-x-2 h-32">
                    {weeklyActivity.map((day, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className="bg-gradient-to-t from-sage-500 to-teal-500 w-full rounded-t-lg mb-2 transition-all duration-500"
                          style={{ 
                            height: `${Math.max((day.sessions / maxWeeklySessions) * 100, day.sessions > 0 ? 10 : 0)}%`
                          }}
                        ></div>
                        <span className="text-xs text-gray-600">{day.day}</span>
                        <span className="text-xs text-gray-500">{day.sessions}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600">
                      Sessions this week: {weeklyActivity.reduce((sum, day) => sum + day.sessions, 0)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Environment Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Leaf className="w-5 h-5 mr-2 text-sage-600" />
                    Environment Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-sage-500 to-sage-600 rounded-lg flex items-center justify-center">
                          <Leaf className="text-white w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">Forest Sanctuary</div>
                          <div className="text-sm text-gray-600">{environmentStats.forest || 0} sessions</div>
                        </div>
                      </div>
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-sage-500 to-sage-600 h-2 rounded-full"
                          style={{ width: `${totalSessions > 0 ? ((environmentStats.forest || 0) / totalSessions) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                          <Waves className="text-white w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">Ocean Retreat</div>
                          <div className="text-sm text-gray-600">{environmentStats.beach || 0} sessions</div>
                        </div>
                      </div>
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full"
                          style={{ width: `${totalSessions > 0 ? ((environmentStats.beach || 0) / totalSessions) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-lavender-500 to-lavender-600 rounded-lg flex items-center justify-center">
                          <Mountain className="text-white w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">Mountain Peak</div>
                          <div className="text-sm text-gray-600">{environmentStats.mountain || 0} sessions</div>
                        </div>
                      </div>
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-lavender-500 to-lavender-600 h-2 rounded-full"
                          style={{ width: `${totalSessions > 0 ? ((environmentStats.mountain || 0) / totalSessions) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Mood Tracking */}
              <MoodTracker />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Recent Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-500" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {achievementsLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {achievements?.slice(0, 5).map((achievement: any) => (
                        <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-lg flex items-center justify-center">
                            <Trophy className="text-white w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-800 text-sm capitalize">
                              {achievement.type.replace('_', ' ')} Achievement
                            </div>
                            <div className="text-xs text-gray-500">
                              Value: {achievement.value} • {new Date(achievement.completedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      )) || (
                        <div className="text-center py-6 text-gray-500">
                          <Award className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                          <p className="text-sm">No achievements yet</p>
                          <p className="text-xs text-gray-400">Complete sessions to earn achievements</p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Active Challenges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2 text-coral-500" />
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
                      {userChallenges?.map((userChallenge: any) => (
                        <div key={userChallenge.id} className="border border-gray-100 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-800 text-sm">
                              {userChallenge.challenge?.name || "Challenge"}
                            </h4>
                            {userChallenge.completed && (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mb-3">
                            {userChallenge.challenge?.description || "Complete the challenge"}
                          </p>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-500">Progress</span>
                            <span className="text-xs font-medium">
                              {userChallenge.progress}/{userChallenge.challenge?.target || 0}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                userChallenge.completed 
                                  ? 'bg-gradient-to-r from-green-500 to-green-600'
                                  : 'bg-gradient-to-r from-sage-500 to-teal-500'
                              }`}
                              style={{ 
                                width: `${Math.min((userChallenge.progress / (userChallenge.challenge?.target || 1)) * 100, 100)}%` 
                              }}
                            ></div>
                          </div>
                          {userChallenge.completed && (
                            <Badge className="mt-2 bg-green-100 text-green-800 text-xs">
                              Completed!
                            </Badge>
                          )}
                        </div>
                      )) || (
                        <div className="text-center py-6 text-gray-500">
                          <Target className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                          <p className="text-sm">No active challenges</p>
                          <p className="text-xs text-gray-400">Check back for new challenges</p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-lavender-500" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Breathing Exercises</span>
                      <span className="font-medium">{totalBreathingExercises}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Average Session</span>
                      <span className="font-medium">
                        {totalSessions > 0 
                          ? Math.round((userStats?.totalMinutes || 0) / totalSessions) 
                          : 0} min
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">This Week</span>
                      <span className="font-medium">
                        {weeklyActivity.reduce((sum, day) => sum + day.sessions, 0)} sessions
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Best Streak</span>
                      <span className="font-medium">{userStats?.currentStreak || 0} days</span>
                    </div>
                  </div>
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
