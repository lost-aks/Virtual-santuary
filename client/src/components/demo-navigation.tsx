import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Home, 
  TreePine, 
  TrendingUp, 
  Users, 
  Wind,
  Bell,
  Menu,
  X,
  ArrowLeft
} from "lucide-react";

export default function DemoNavigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/demo", label: "Dashboard", icon: Home },
    { href: "/demo/environments", label: "Environments", icon: TreePine },
    { href: "/demo/progress", label: "Progress", icon: TrendingUp },
    { href: "/demo/community", label: "Community", icon: Users },
    { href: "/demo/breathing", label: "Breathing", icon: Wind },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-sage-500 rounded-full flex items-center justify-center">
              <Leaf className="text-white text-sm" />
            </div>
            <span className="text-xl font-semibold text-gray-800">Serenity VR</span>
            <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700">
              Demo Mode
            </Badge>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location === item.href || 
                (item.href !== "/demo" && location.startsWith(item.href));
              
              return (
                <Link key={item.href} href={item.href}>
                  <button 
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-teal-100 text-teal-700' 
                        : 'text-gray-600 hover:text-teal-600 hover:bg-teal-50'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Exit Demo
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = location === item.href || 
                  (item.href !== "/demo" && location.startsWith(item.href));
                
                return (
                  <Link key={item.href} href={item.href}>
                    <button 
                      className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive 
                          ? 'bg-teal-100 text-teal-700' 
                          : 'text-gray-600 hover:text-teal-600 hover:bg-teal-50'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  </Link>
                );
              })}
              
              <div className="border-t border-gray-200 pt-2 mt-2">
                <Link href="/">
                  <button 
                    className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Exit Demo</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}