import DemoNavigation from "@/components/demo-navigation";
import DemoMobileNav from "@/components/demo-mobile-nav";
import DemoMoodTracker from "@/components/demo-mood-tracker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function DemoProgress() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sage-50">
      <DemoNavigation />
      <DemoMobileNav />
      
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-medium">
            Demo Mode - Try mood tracking with full functionality!
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Track Your Progress
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor your mental wellness journey with daily mood tracking and progress insights.
          </p>
        </div>

        <DemoMoodTracker />
      </div>
    </div>
  );
}