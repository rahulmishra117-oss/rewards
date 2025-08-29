import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User, LogOut } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isLoggedIn = location.pathname.startsWith('/member');

  const publicNavItems = [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/rewards", label: "Rewards" },
    { href: "/help", label: "Help" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const memberNavItems = [
    { href: "/member/dashboard", label: "Dashboard" },
    { href: "/member/surveys", label: "Surveys" },
    { href: "/member/rewards", label: "Rewards" },
    { href: "/member/profile", label: "Profile" },
    { href: "/member/support", label: "Support" },
  ];

  const navItems = isLoggedIn ? memberNavItems : publicNavItems;

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to={isLoggedIn ? "/member/dashboard" : "/"} className="flex items-center space-x-3 group transition-all duration-300 hover:scale-105">
            <img src={logo} alt="Applause One" className="h-8 w-8 rounded-lg transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/25" />
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent transition-all duration-300 group-hover:from-primary/90 group-hover:to-primary/70">
                Applause One
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block transition-all duration-300 group-hover:text-primary/60">
                Opinions & Rewards
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  isActive(item.href)
                    ? "text-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                {item.label}
                {/* Animated underline */}
                <span className={`absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-primary to-success transform -translate-x-1/2 transition-all duration-300 ${
                  isActive(item.href) 
                    ? "w-8 opacity-100" 
                    : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-100"
                }`}></span>
                {/* Hover glow effect */}
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {isLoggedIn ? (
              <>
                <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
                <Button variant="outline" size="sm" className="border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 hover:scale-105">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105">
                  <Link to="/member/dashboard">Login</Link>
                </Button>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5" 
                  asChild
                >
                  <Link to="/member/dashboard">Join Now</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`relative text-lg font-medium transition-all duration-300 hover:text-primary hover:translate-x-2 ${
                      isActive(item.href) ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute -left-3 top-1/2 w-1 h-6 bg-gradient-to-b from-primary to-success rounded-full transform -translate-y-1/2"></span>
                    )}
                  </Link>
                ))}
                <div className="pt-4 border-t space-y-3">
                  {isLoggedIn ? (
                    <>
                      <Button variant="ghost" className="w-full justify-start">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="ghost" className="w-full" asChild>
                        <Link to="/member/dashboard" onClick={() => setIsOpen(false)}>
                          Login
                        </Link>
                      </Button>
                      <Button className="w-full btn-primary" asChild>
                        <Link to="/member/dashboard" onClick={() => setIsOpen(false)}>
                          Join Now
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;