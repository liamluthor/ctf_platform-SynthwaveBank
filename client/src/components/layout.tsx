import React from "react";
import { Link, useLocation } from "wouter";
import { CreditCard, Menu, X, User, LogOut, LayoutDashboard, Settings, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = `/`;
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/">
            <a className="flex items-center gap-2 font-display text-2xl font-bold tracking-wider text-primary hover:text-primary/80 transition-colors">
              <CreditCard className="h-8 w-8 text-secondary animate-pulse" />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent glow-text">
                SYNTHWAVE CU
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {!isLoggedIn ? (
              <>
                <Link href="/"><a className="text-muted-foreground hover:text-foreground transition-colors">Personal</a></Link>
                <Link href="/"><a className="text-muted-foreground hover:text-foreground transition-colors">Business</a></Link>
                <Link href="/"><a className="text-muted-foreground hover:text-foreground transition-colors">Loans</a></Link>
                <div className="flex items-center gap-4 ml-4">
                  <Link href="/login">
                    <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                      Login
                    </Button>
                  </Link>
                  <Button className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(255,0,255,0.5)]">
                    Open Account
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link href="/dashboard"><a className={`transition-colors ${location === '/dashboard' ? 'text-secondary' : 'text-muted-foreground hover:text-foreground'}`}>Dashboard</a></Link>
                <Link href="/transfer"><a className={`transition-colors ${location === '/transfer' ? 'text-secondary' : 'text-muted-foreground hover:text-foreground'}`}>Transfer</a></Link>
                <Link href="/profile"><a className={`transition-colors ${location === '/profile' ? 'text-secondary' : 'text-muted-foreground hover:text-foreground'}`}>Profile</a></Link>
                <Link href="/preferences"><a className={`transition-colors ${location === '/preferences' ? 'text-secondary' : 'text-muted-foreground hover:text-foreground'}`}>Preferences</a></Link>
                <Link href="/admin"><a className={`transition-colors ${location === '/admin' ? 'text-secondary' : 'text-muted-foreground hover:text-foreground'}`}>Admin</a></Link>
                <div className="flex items-center gap-2 ml-4">
                  <span className="text-xs text-muted-foreground mr-2">Welcome, {user?.username}</span>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              </>
            )}
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card border-l border-white/10 w-[300px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/"><a className="text-lg font-medium text-foreground hover:text-primary">Home</a></Link>
                  {!isLoggedIn ? (
                    <>
                      <Link href="/login"><a className="text-lg font-medium text-foreground hover:text-primary">Login</a></Link>
                      <a href="#" className="text-lg font-medium text-foreground hover:text-primary">Personal</a>
                      <a href="#" className="text-lg font-medium text-foreground hover:text-primary">Business</a>
                    </>
                  ) : (
                    <>
                      <Link href="/dashboard"><a className="text-lg font-medium text-foreground hover:text-primary">Dashboard</a></Link>
                      <Link href="/transfer"><a className="text-lg font-medium text-foreground hover:text-primary">Transfer</a></Link>
                      <Link href="/profile"><a className="text-lg font-medium text-foreground hover:text-primary">Profile</a></Link>
                      <Link href="/preferences"><a className="text-lg font-medium text-foreground hover:text-primary">Preferences</a></Link>
                      <Link href="/admin"><a className="text-lg font-medium text-foreground hover:text-primary">Admin</a></Link>
                      <button onClick={handleLogout} className="text-lg font-medium text-destructive hover:text-destructive/80 text-left">Logout</button>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-black/40 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">About Us</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/about/our-story"><a className="hover:text-secondary">Our Story</a></Link></li>
                <li><Link href="/about/careers"><a className="hover:text-secondary">Careers</a></Link></li>
                <li><Link href="/about/investor-relations"><a className="hover:text-secondary">Investor Relations</a></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/about/contact"><a className="hover:text-secondary">Contact Us</a></Link></li>
                <li><Link href="/legal/security"><a className="hover:text-secondary">Security</a></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/legal/privacy"><a className="hover:text-secondary">Privacy Policy</a></Link></li>
                <li><Link href="/legal/terms"><a className="hover:text-secondary">Terms of Service</a></Link></li>
                <li><Link href="/legal/accessibility"><a className="hover:text-secondary">Accessibility</a></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">Connect</h3>
              <div className="flex gap-4">
                <Globe className="h-6 w-6 text-muted-foreground hover:text-secondary cursor-pointer" />
                <Settings className="h-6 w-6 text-muted-foreground hover:text-secondary cursor-pointer" />
                <Shield className="h-6 w-6 text-muted-foreground hover:text-secondary cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
            <p>&copy; 2084 Synthwave Credit Union. All rights reserved. Insured by NCUA (Neon Credit Union Administration).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
