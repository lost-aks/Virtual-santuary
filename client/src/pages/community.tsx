import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navigation from "@/components/navigation";
import MobileNav from "@/components/mobile-nav";
import CommunityChat from "@/components/community-chat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  MessageCircle, 
  Trophy, 
  Heart,
  Target,
  Calendar,
  CheckCircle,
  Star,
  Award,
  TrendingUp
} from "lucide-react";

export default function Community() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Active challenges query
  const { data: challenges, isLoading: challengesLoading } = useQuery({
    queryKey: ["/api/challenges"],
    retry: false,
  });

  // User challenges query
  const { data: userChallenges, isLoading: userChallengesLoading } = useQuery({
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <Navigation />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Community Support
            </h1>
            <p className="text-xl text-gray-600">
              Connect with others on similar wellness journeys through anonymous support and shared experiences
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Users className="text-white w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">1,247</div>
                <div className="text-sm text-gray-600">Active Members</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-lavender-500 to-coral-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="text-white w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">47</div>
                <div className="text-sm text-gray-600">Online Now</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-coral-500 to-lavender-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Heart className="text-white w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">8,543</div>
                <div className="text-sm text-gray-600">Support Messages</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-sage-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Trophy className="text-white w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">12</div>
                <div className="text-sm text-gray-600">Active Challenges</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Community Chat - Takes up 2 columns */}
            <div className="lg:col-span-2">
              <CommunityChat />
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Wellness Challenges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-coral-500" />
                    Weekly Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {challengesLoading || userChallengesLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto"></div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Sample challenges based on the design */}
                      <div className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-800 text-sm">7-Day Mindfulness Streak</h4>
                          <span className="text-sm text-sage-600 font-medium">5/7 days</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">Practice mindfulness for at least 10 minutes each day</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div className="bg-gradient-to-r from-sage-500 to-teal-500 h-2 rounded-full" style={{ width: '71%' }}></div>
                        </div>
                        <div className="text-xs text-gray-500">2 days remaining</div>
                      </div>

                      <div className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-800 text-sm">Breathing Master</h4>
                          <span className="text-sm text-lavender-600 font-medium">3/5 sessions</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">Complete 5 guided breathing exercises this week</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div className="bg-gradient-to-r from-lavender-500 to-coral-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                        <div className="text-xs text-gray-500">2 sessions to go</div>
                      </div>

                      <div className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-800 text-sm">Environment Explorer</h4>
                          <span className="text-sm text-teal-600 font-medium">2/3 environments</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">Try meditation in all three VR environments</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div className="bg-gradient-to-r from-teal-500 to-sage-500 h-2 rounded-full" style={{ width: '67%' }}></div>
                        </div>
                        <div className="text-xs text-gray-500">1 environment remaining</div>
                      </div>

                      <div className="text-center pt-4">
                        <Button variant="outline" size="sm" className="w-full">
                          View All Challenges
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Community Guidelines */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="w-5 h-5 mr-2 text-coral-500" />
                    Community Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-gray-600">Be kind and supportive to others</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-gray-600">Share your experiences anonymously</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-gray-600">Respect privacy and confidentiality</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-gray-600">No medical advice or diagnosis</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <p className="text-gray-600">Report inappropriate content</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Inspiring Quote */}
              <Card className="bg-gradient-to-br from-teal-50 to-sage-50 border-teal-200">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="text-white w-6 h-6" />
                  </div>
                  <blockquote className="text-gray-700 italic mb-4">
                    "The present moment is the only time over which we have dominion."
                  </blockquote>
                  <cite className="text-sm text-gray-500 font-medium">— Thích Nhất Hạnh</cite>
                </CardContent>
              </Card>

              {/* Crisis Resources */}
              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="flex items-center text-red-700">
                    <Heart className="w-5 h-5 mr-2" />
                    Need Immediate Help?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-red-600 mb-4">
                    If you're experiencing thoughts of self-harm or suicide, please reach out for immediate help.
                  </p>
                  <div className="space-y-2">
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => window.open('tel:988', '_blank')}
                    >
                      Call 988 - Crisis Lifeline
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full border-red-300 text-red-600"
                      onClick={() => window.open('sms:741741', '_blank')}
                    >
                      Text HOME to 741741
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Leaderboard */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-lavender-500" />
                    Weekly Leaderboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">1</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-sm">Anonymous Warrior</div>
                        <div className="text-xs text-gray-500">47 sessions this week</div>
                      </div>
                      <Award className="w-5 h-5 text-yellow-500" />
                    </div>

                    <div className="flex items-center space-x-3 p-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">2</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-sm">Peaceful Mind</div>
                        <div className="text-xs text-gray-500">38 sessions this week</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-2 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">3</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-sm">Zen Explorer</div>
                        <div className="text-xs text-gray-500">32 sessions this week</div>
                      </div>
                    </div>

                    <div className="text-center pt-2">
                      <Badge variant="secondary" className="text-xs">
                        You're ranked #15 this week
                      </Badge>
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
