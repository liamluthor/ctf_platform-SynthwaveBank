import React from "react";
import { Layout } from "@/components/layout";
import { Briefcase, Code, Users, Zap, Heart, Coffee } from "lucide-react";

export default function Careers() {
  const openings = [
    {
      title: "Senior Blockchain Engineer",
      department: "Engineering",
      location: "Neo-Miami, FL / Remote",
      type: "Full-time",
    },
    {
      title: "UX Designer - Retro Futures",
      department: "Design",
      location: "Remote",
      type: "Full-time",
    },
    {
      title: "Cybersecurity Analyst",
      department: "Security",
      location: "Cyber-London, UK",
      type: "Full-time",
    },
    {
      title: "Member Experience Specialist",
      department: "Support",
      location: "Neo-Tokyo, JP / Hybrid",
      type: "Full-time",
    },
    {
      title: "Quantum Finance Developer",
      department: "Engineering",
      location: "Remote",
      type: "Contract",
    },
  ];

  const benefits = [
    {
      icon: <Zap className="h-8 w-8 text-secondary" />,
      title: "Competitive Salary",
      description: "Above-market compensation with annual reviews and performance bonuses",
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Health & Wellness",
      description: "Comprehensive health, dental, vision, and mental health support",
    },
    {
      icon: <Coffee className="h-8 w-8 text-secondary" />,
      title: "Work-Life Balance",
      description: "Flexible hours, unlimited PTO, and remote-first culture",
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Growth & Learning",
      description: "Annual education stipend and conference attendance",
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Inclusive Culture",
      description: "Diverse team from 30+ countries building the future together",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Equity & Ownership",
      description: "Stock options and profit-sharing for all employees",
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Build the Retro-Future
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
              Join our team of innovators, dreamers, and builders who are reimagining what banking can be.
              At Synthwave Credit Union, we're not just writing code—we're creating the financial foundation
              for tomorrow's digital frontier.
            </p>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Why Synthwave CU?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur hover:border-secondary/50 transition-all duration-300"
                  >
                    <div className="mb-4">{benefit.icon}</div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Open Positions</h2>
              <div className="space-y-4">
                {openings.map((job, index) => (
                  <div
                    key={index}
                    className="border border-white/10 rounded-lg p-6 bg-black/40 backdrop-blur hover:border-secondary/50 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-bold text-white mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {job.department}
                          </span>
                          <span>{job.location}</span>
                          <span className="text-secondary">{job.type}</span>
                        </div>
                      </div>
                      <button className="border border-secondary text-secondary px-6 py-2 rounded hover:bg-secondary hover:text-black transition-all duration-300 whitespace-nowrap">
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Our Values</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-l-4 border-secondary pl-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">Innovation First</h3>
                  <p className="text-muted-foreground">
                    We embrace cutting-edge technology and aren't afraid to experiment. From quantum encryption
                    to neural interfaces, we're always pushing the boundaries.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">Member-Centric</h3>
                  <p className="text-muted-foreground">
                    Every decision we make starts with one question: How does this serve our members?
                    Their success is our mission.
                  </p>
                </div>
                <div className="border-l-4 border-secondary pl-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">Radical Transparency</h3>
                  <p className="text-muted-foreground">
                    Open communication, honest feedback, and clear expectations. We believe the best work
                    happens when everyone knows the full picture.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">Inclusive Excellence</h3>
                  <p className="text-muted-foreground">
                    Diverse perspectives make us stronger. We actively seek out and celebrate differences
                    in background, thought, and approach.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Don't See Your Role?</h2>
              <p className="text-muted-foreground mb-4">
                We're always looking for exceptional talent. If you think you'd be a great fit for
                Synthwave Credit Union, we want to hear from you.
              </p>
              <p className="text-white mb-6">
                Send your resume and a note about why you're excited about the retro-future to:{" "}
                <a href="mailto:careers@synthwave.cu" className="text-secondary hover:underline">
                  careers@synthwave.cu
                </a>
              </p>
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">Synthwave Credit Union</p>
                <p className="mb-2">Attn: Human Resources</p>
                <p>123 Synthwave Plaza, Neo-Miami, FL 33180</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
