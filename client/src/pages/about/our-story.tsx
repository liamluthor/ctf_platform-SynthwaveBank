import React from "react";
import { Layout } from "@/components/layout";
import { Zap, Globe, Users, TrendingUp } from "lucide-react";

export default function OurStory() {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Our Story
            </h1>

            <div className="prose prose-invert max-w-none">
              <div className="mb-12">
                <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                  Founded in 2077, Synthwave Credit Union emerged from the neon-lit streets of Neo-Miami with a vision:
                  to bring retro-future banking to the digital age. We're not just a financial institution—we're a movement.
                </p>

                <div className="grid md:grid-cols-2 gap-6 my-12">
                  <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                    <Zap className="h-12 w-12 text-secondary mb-4" />
                    <h3 className="font-display text-xl font-bold text-white mb-2">Lightning Fast</h3>
                    <p className="text-muted-foreground text-sm">
                      Transactions at the speed of light. Our quantum-encrypted network processes your transfers
                      faster than you can say "synthwave."
                    </p>
                  </div>

                  <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                    <Globe className="h-12 w-12 text-primary mb-4" />
                    <h3 className="font-display text-xl font-bold text-white mb-2">Global Reach</h3>
                    <p className="text-muted-foreground text-sm">
                      From Neo-Tokyo to Cyber-London, we serve members across every corner of the metaverse
                      and beyond.
                    </p>
                  </div>

                  <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                    <Users className="h-12 w-12 text-secondary mb-4" />
                    <h3 className="font-display text-xl font-bold text-white mb-2">Community First</h3>
                    <p className="text-muted-foreground text-sm">
                      As a credit union, we're owned by our members. Your success is our success,
                      creating a financial ecosystem that works for everyone.
                    </p>
                  </div>

                  <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                    <TrendingUp className="h-12 w-12 text-primary mb-4" />
                    <h3 className="font-display text-xl font-bold text-white mb-2">Exponential Growth</h3>
                    <p className="text-muted-foreground text-sm">
                      Starting with just 100 members in our first year, we've grown to serve over 2.5 million
                      users across the digital frontier.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-4 glow-text">The Genesis</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  In the aftermath of the Great Digital Crash of 2076, traditional banks failed millions.
                  A group of visionary developers, financiers, and retro-futurists came together in a converted
                  arcade in downtown Neo-Miami. Their mission? To build a banking system that could never fail its members.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Drawing inspiration from the neon aesthetics and optimistic futurism of the 1980s, they created
                  Synthwave Credit Union—a financial institution that combines cutting-edge technology with
                  old-school values of trust, transparency, and community.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-4 glow-text">Our Mission</h2>
                <blockquote className="border-l-4 border-secondary pl-6 italic text-lg text-muted-foreground my-6">
                  "To empower every individual with the financial tools they need to thrive in the retro-future,
                  while maintaining the warmth and community spirit of a neighborhood credit union."
                </blockquote>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-4 glow-text">Timeline</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 font-display text-secondary font-bold">2077</div>
                    <div className="text-muted-foreground">Synthwave CU founded with 100 charter members</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 font-display text-secondary font-bold">2078</div>
                    <div className="text-muted-foreground">Launched first quantum-encrypted mobile app</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 font-display text-secondary font-bold">2080</div>
                    <div className="text-muted-foreground">Reached 500,000 members globally</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 font-display text-secondary font-bold">2082</div>
                    <div className="text-muted-foreground">Introduced instant crypto-fiat conversion</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-24 font-display text-secondary font-bold">2084</div>
                    <div className="text-muted-foreground">Serving 2.5M+ members across 47 metaverses</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Join the Movement</h2>
                <p className="text-muted-foreground mb-4">
                  Today, Synthwave Credit Union continues to push the boundaries of what banking can be.
                  We're more than just accounts and transactions—we're a community of forward-thinking individuals
                  who believe in a brighter, more inclusive financial future.
                </p>
                <p className="text-white font-semibold">
                  Welcome to the retro-future. Welcome home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
