import { Link, useLocation } from "wouter";
import { 
  Home, 
  TreePine, 
  TrendingUp, 
  Users, 
  User
} from "lucide-react";

export default function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/environments", label: "Environments", icon: TreePine },
    { href: "/progress", label: "Progress", icon: TrendingUp },
    { href: "/community", label: "Community", icon: Users },
    { href: "/breathing", label: "Profile", icon: User }, // Using breathing as profile for demo
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = location === item.href || 
            (item.href !== "/" && location.startsWith(item.href));
          
          return (
            <Link key={item.href} href={item.href}>
              <button 
                className={`flex flex-col items-center justify-center space-y-1 h-full transition-colors ${
                  isActive 
                    ? 'text-teal-600 mobile-nav-active' 
                    : 'text-gray-500 hover:text-teal-600'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
