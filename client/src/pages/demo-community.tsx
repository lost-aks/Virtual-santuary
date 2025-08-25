import DemoNavigation from "@/components/demo-navigation";
import DemoMobileNav from "@/components/demo-mobile-nav";
import DemoCommunityChat from "@/components/demo-community-chat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, Users, MessageCircle, Trophy, Heart, Target, Calendar, CheckCircle, Star, Award, TrendingUp } from "lucide-react";

export default function DemoCommunity() {
  // Mock data for demo
  const challenges = [
    {
      id: 1,
      title: "7-Day Mindfulness Challenge",
      description: "Practice mindfulness for 10 minutes daily",
      participants: 234,
      duration: "7 days",
      difficulty: "Beginner",
      status: "active"
    },
    {
      id: 2,
      title: "Breathing Master",
      description: "Complete 5 different breathing exercises",
      participants: 156,
      duration: "Ongoing",
      difficulty: "Intermediate",
      status: "active"
    }
  ];

  const achievements = [
    { id: 1, name: "First Steps", description: "Completed your first meditation", earned: true },
    { id: 2, name: "Week Warrior", description: "7 consecutive days of practice", earned: false },
    { id: 3, name: "Community Helper", description: "Helped 5 community members", earned: true }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <DemoNavigation />
      <DemoMobileNav />
      
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-medium">
            Demo Mode - Community features are fully functional!
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Wellness Community
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with others on their mental wellness journey. Share experiences, find support, and grow together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Community Chat */}
          <div className="lg:col-span-2">
            <DemoCommunityChat />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Community Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Members Online</span>
                  <Badge variant="default" className="bg-green-500">
                    <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                    47
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Members</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Messages Today</span>
                  <span className="font-semibold">89</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Challenges</span>
                  <span className="font-semibold">{challenges.length}</span>
                </div>
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Active Challenges
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {challenges.map((challenge) => (
                  <div key={challenge.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{challenge.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {challenge.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{challenge.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{challenge.participants} participants</span>
                      <span>{challenge.duration}</span>
                    </div>
                    <Button size="sm" className="w-full mt-3 bg-gradient-to-r from-teal-500 to-sage-500 text-white">
                      Join Challenge
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id} 
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      achievement.earned ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-500'
                    }`}>
                      {achievement.earned ? <Trophy className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{achievement.name}</p>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                    </div>
                    {achievement.earned && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Community Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Community Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 space-y-2">
                <p>• Be kind and supportive to all members</p>
                <p>• Share your experiences honestly</p>
                <p>• Respect privacy and confidentiality</p>
                <p>• No medical or professional advice</p>
                <p>• Report inappropriate content</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}