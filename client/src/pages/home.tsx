import React from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Zap, Globe, ShieldCheck } from "lucide-react";
import heroImage from "@assets/generated_images/synthwave_style_futuristic_credit_card.png";
import { Link } from "wouter";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0 pointer-events-none"></div>
        <div className="container relative z-10 mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
              BANKING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary animate-pulse">
                RE-IMAGINED
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Secure your assets in the digital grid. Fast transfers, unbreakable encryption, and a neon-soaked user experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login">
                <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(255,0,255,0.4)]">
                  Access Account
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                Learn More
              </Button>
            </div>
            
            <div className="pt-8 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-secondary h-4 w-4" />
                <span>256-bit Encryption</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full"></div>
              <div className="flex items-center gap-2">
                <Globe className="text-primary h-4 w-4" />
                <span>Global Access</span>
              </div>
            </div>
          </div>
          
          <div className="relative group perspective-1000">
             <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
             <img 
               src={heroImage} 
               alt="Futuristic Credit Card" 
               className="relative rounded-xl shadow-2xl transform transition-transform duration-500 hover:scale-105 hover:rotate-2 w-full max-w-md mx-auto"
             />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-black/20 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Why Synthwave CU?</h2>
            <p className="text-muted-foreground">We combine old-school reliability with new-school technology. Experience the future of finance today.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-white/10 hover:border-primary/50 transition-colors group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/40 transition-colors">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Instant Transfers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Move your credits anywhere in the world at light speed. No delays, no hidden fees.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-white/10 hover:border-secondary/50 transition-colors group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4 group-hover:bg-secondary/40 transition-colors">
                  <Lock className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl">Ironclad Security</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Protected by state-of-the-art firewalls and AI-driven fraud detection systems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-white/10 hover:border-accent/50 transition-colors group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/40 transition-colors">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">Universal Access</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Access your accounts from any terminal, anywhere in the grid.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Hidden Info (Simulating the hidden flags mentioned in prompt) */}
      <div className="container mx-auto px-4 py-8 text-center opacity-50 text-xs text-muted-foreground font-mono">
        <p>SYSTEM STATUS: ONLINE. 6 SECURITY PROTOCOLS ACTIVE.</p>
      </div>
    </Layout>
  );
}
