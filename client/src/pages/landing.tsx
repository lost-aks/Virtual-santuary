import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Play, Users, BarChart3, Heart, Shield } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };
  
  const handleDemo = async () => {
    try {
      // Initialize demo user
      await fetch("/api/demo/init");
      // Redirect to demo home
      window.location.href = "/demo";
    } catch (error) {
      console.error("Demo initialization failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-sage-500 rounded-full flex items-center justify-center">
                <Leaf className="text-white text-sm" />
              </div>
              <span className="text-xl font-semibold text-gray-800">Serenity VR</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={handleLogin}
                className="bg-gradient-to-r from-teal-500 to-sage-500 text-white hover:shadow-lg"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-sage-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                Your Personal
                <span className="bg-gradient-to-r from-teal-500 to-sage-500 bg-clip-text text-transparent">
                  {" "}Wellness Sanctuary
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Immerse yourself in tranquil VR environments designed to reduce stress, 
                build mindfulness, and support your mental wellness journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={handleLogin}
                  className="bg-gradient-to-r from-teal-500 to-sage-500 text-white px-8 py-4 text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Start Your Journey
                </Button>
                <Button 
                  onClick={handleDemo}
                  variant="outline"
                  className="px-8 py-4 text-lg border-teal-500 text-teal-600 hover:bg-teal-50 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Try Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20 animate-float">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-teal-100 to-sage-100 rounded-xl mb-6 flex items-center justify-center">
                    <Play className="text-teal-600 w-16 h-16" />
                  </div>
                  <div className="p-4 bg-white/50 rounded-xl">
                    <div className="flex items-center justify-between text-sm text-gray-700 mb-2">
                      <span>Experience Preview</span>
                      <span className="font-semibold">Forest Meditation</span>
                    </div>
                    <div className="bg-gradient-to-r from-teal-500 to-sage-500 h-2 rounded-full"></div>
                    <div className="text-xs text-gray-600 mt-2">Immersive 3D Environment</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Everything You Need for Mental Wellness
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and environments designed by mental health professionals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-sage-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Leaf className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3D Environments</h3>
                <p className="text-gray-600">
                  Immerse yourself in peaceful virtual worlds - from tranquil forests to calming beaches
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-lavender-500 to-coral-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Mood Tracking</h3>
                <p className="text-gray-600">
                  Monitor your emotional well-being with intuitive tracking and insightful analytics
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-coral-500 to-lavender-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Breathing Exercises</h3>
                <p className="text-gray-600">
                  Guided breathing techniques with visual cues to reduce anxiety and promote calm
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Community Support</h3>
                <p className="text-gray-600">
                  Connect anonymously with others on similar wellness journeys for mutual support
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-lavender-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Play className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Guided Sessions</h3>
                <p className="text-gray-600">
                  Professional meditation and mindfulness sessions tailored to your needs
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-coral-500 to-sage-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Crisis Resources</h3>
                <p className="text-gray-600">
                  Access to professional mental health resources and crisis support when needed
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-teal-600 to-sage-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Wellness Journey?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have found peace and balance through our immersive wellness platform
          </p>
          <Button 
            onClick={handleLogin}
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
          >
            Start Free Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-sage-500 rounded-full flex items-center justify-center">
                <Leaf className="text-white text-sm" />
              </div>
              <span className="text-xl font-semibold">Serenity VR</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Your personal mental wellness sanctuary, designed to provide immersive, 
              therapeutic experiences that promote mindfulness and emotional well-being.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-gray-400 text-sm">© 2024 Serenity VR. All rights reserved.</p>
              <p className="text-gray-400 text-sm mt-2">Built with ❤️ for mental wellness</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
