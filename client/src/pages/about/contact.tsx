import React from "react";
import { Layout } from "@/components/layout";
import { Mail, Phone, MapPin, Clock, MessageSquare, Headphones } from "lucide-react";

export default function Contact() {
  const locations = [
    {
      city: "Neo-Miami",
      address: "123 Synthwave Plaza",
      region: "Florida 33180",
      phone: "+1 (555) 796-8428",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM EST",
    },
    {
      city: "Cyber-London",
      address: "42 Neon Street, Level 7",
      region: "London EC1A 1BB, UK",
      phone: "+44 (555) 123-4567",
      hours: "Mon-Fri: 9:00 AM - 5:00 PM GMT",
    },
    {
      city: "Neo-Tokyo",
      address: "15-3 Retro Tower, Shibuya",
      region: "Tokyo 150-0042, Japan",
      phone: "+81 (555) 987-6543",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM JST",
    },
  ];

  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8 text-secondary" />,
      title: "Phone Support",
      description: "24/7 member support line",
      contact: "+1 (555) SYNTHWAVE",
      subtext: "+1 (555) 796-8492",
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: "Email Support",
      description: "Response within 24 hours",
      contact: "support@synthwave.cu",
      subtext: null,
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-secondary" />,
      title: "Live Chat",
      description: "Available 24/7 in your app",
      contact: "Open Mobile App",
      subtext: "Average wait: <2 minutes",
    },
    {
      icon: <Headphones className="h-8 w-8 text-primary" />,
      title: "Virtual Assistant",
      description: "AI-powered instant help",
      contact: "Chat with Nova",
      subtext: "Available on website",
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
              We're here to help 24/7/365. Whether you're a member or just curious about the retro-future
              of banking, we'd love to hear from you.
            </p>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Get In Touch</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur hover:border-secondary/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">{method.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-bold text-white mb-1">{method.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                        <p className="text-white font-semibold mb-1">{method.contact}</p>
                        {method.subtext && (
                          <p className="text-xs text-muted-foreground">{method.subtext}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Branch Locations</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {locations.map((location, index) => (
                  <div
                    key={index}
                    className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur"
                  >
                    <h3 className="font-display text-xl font-bold text-white mb-4">{location.city}</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div className="text-muted-foreground">
                          <p>{location.address}</p>
                          <p>{location.region}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <a href={`tel:${location.phone}`} className="text-muted-foreground hover:text-secondary">
                          {location.phone}
                        </a>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">{location.hours}</p>
                      </div>
                    </div>
                    <button className="mt-4 w-full border border-secondary text-secondary px-4 py-2 rounded hover:bg-secondary hover:text-black transition-all duration-300 text-sm">
                      Get Directions
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Send Us a Message</h2>
              <div className="border border-primary/30 rounded-lg p-8 bg-black/40 backdrop-blur">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Subject</label>
                    <select className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-secondary transition-colors">
                      <option>General Inquiry</option>
                      <option>Account Support</option>
                      <option>Technical Issue</option>
                      <option>Partnership Opportunity</option>
                      <option>Media/Press</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Message</label>
                    <textarea
                      rows={6}
                      className="w-full bg-black/60 border border-white/10 rounded px-4 py-2 text-white placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded font-semibold hover:shadow-[0_0_20px_rgba(255,0,255,0.5)] transition-all duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Department Directory</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">General Support</h3>
                  <p className="text-sm text-muted-foreground mb-2">Account questions and member services</p>
                  <a href="mailto:support@synthwave.cu" className="text-secondary hover:underline text-sm">
                    support@synthwave.cu
                  </a>
                </div>

                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">Technical Support</h3>
                  <p className="text-sm text-muted-foreground mb-2">App issues and technical problems</p>
                  <a href="mailto:tech@synthwave.cu" className="text-secondary hover:underline text-sm">
                    tech@synthwave.cu
                  </a>
                </div>

                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">Fraud & Security</h3>
                  <p className="text-sm text-muted-foreground mb-2">Report suspicious activity (24/7)</p>
                  <a href="tel:+1-555-796-8737" className="text-secondary hover:underline text-sm">
                    +1 (555) 796-8737
                  </a>
                </div>

                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">Business Banking</h3>
                  <p className="text-sm text-muted-foreground mb-2">Commercial accounts and services</p>
                  <a href="mailto:business@synthwave.cu" className="text-secondary hover:underline text-sm">
                    business@synthwave.cu
                  </a>
                </div>

                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">Loan Services</h3>
                  <p className="text-sm text-muted-foreground mb-2">Mortgages, auto loans, personal loans</p>
                  <a href="mailto:loans@synthwave.cu" className="text-secondary hover:underline text-sm">
                    loans@synthwave.cu
                  </a>
                </div>

                <div className="border border-white/10 rounded p-4 bg-black/40 backdrop-blur">
                  <h3 className="font-display text-white font-bold mb-1">Media & Press</h3>
                  <p className="text-sm text-muted-foreground mb-2">Press inquiries and media relations</p>
                  <a href="mailto:press@synthwave.cu" className="text-secondary hover:underline text-sm">
                    press@synthwave.cu
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Headquarters</h2>
              <div className="text-muted-foreground mb-6">
                <p className="mb-2">Synthwave Credit Union</p>
                <p className="mb-2">123 Synthwave Plaza</p>
                <p className="mb-2">Neo-Miami, FL 33180</p>
                <p className="mb-4">United States</p>
                <p className="mb-2">
                  Main Line:{" "}
                  <a href="tel:+1-555-796-8428" className="text-secondary hover:underline">
                    +1 (555) 796-8428
                  </a>
                </p>
                <p className="mb-2">
                  Fax:{" "}
                  <a href="tel:+1-555-796-8429" className="text-secondary hover:underline">
                    +1 (555) 796-8429
                  </a>
                </p>
              </div>
              <div className="text-sm text-white">
                <p className="font-semibold mb-2">Business Hours:</p>
                <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 7:00 PM EST</p>
                <p className="text-muted-foreground">Saturday: 9:00 AM - 5:00 PM EST</p>
                <p className="text-muted-foreground">Sunday: Closed</p>
                <p className="text-muted-foreground mt-2 italic">
                  (24/7 phone support and online banking always available)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
