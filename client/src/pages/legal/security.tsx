import React from "react";
import { Layout } from "@/components/layout";
import { Shield, Lock, Eye, Fingerprint, Server, AlertTriangle } from "lucide-react";

export default function Security() {
  const securityFeatures = [
    {
      icon: <Lock className="h-10 w-10 text-secondary" />,
      title: "256-bit Quantum Encryption",
      description: "Military-grade encryption protects your data in transit and at rest, resistant to quantum computing attacks.",
    },
    {
      icon: <Fingerprint className="h-10 w-10 text-primary" />,
      title: "Biometric Authentication",
      description: "Face ID, fingerprint, and neural pattern recognition ensure only you can access your account.",
    },
    {
      icon: <Eye className="h-10 w-10 text-secondary" />,
      title: "24/7 Monitoring",
      description: "AI-powered fraud detection monitors every transaction in real-time, flagging suspicious activity instantly.",
    },
    {
      icon: <Server className="h-10 w-10 text-primary" />,
      title: "Distributed Infrastructure",
      description: "Your data is replicated across multiple secure data centers, ensuring 99.99% uptime and disaster recovery.",
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Shield className="h-12 w-12 text-secondary" />
              <h1 className="font-display text-5xl font-bold text-white glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Security
              </h1>
            </div>
            <p className="text-xl text-muted-foreground mb-12">
              Your security is our top priority. We employ cutting-edge technology and industry-leading
              practices to protect your financial data and ensure your peace of mind.
            </p>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">How We Protect You</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur"
                  >
                    <div className="mb-4">{feature.icon}</div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Your Security Checklist</h2>
              <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="bg-secondary/20 rounded-full p-1 flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span><strong className="text-white">Use strong passwords:</strong> Minimum 12 characters with letters, numbers, and symbols</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-secondary/20 rounded-full p-1 flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span><strong className="text-white">Enable two-factor authentication:</strong> Add an extra layer of security to your account</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-secondary/20 rounded-full p-1 flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span><strong className="text-white">Monitor your accounts:</strong> Review transactions regularly and report anything suspicious</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-secondary/20 rounded-full p-1 flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span><strong className="text-white">Beware of phishing:</strong> Never share your password or personal info via email or text</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-secondary/20 rounded-full p-1 flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span><strong className="text-white">Keep software updated:</strong> Update your app and devices regularly for the latest security patches</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6 backdrop-blur">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="h-8 w-8 text-red-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">Report Fraud Immediately</h3>
                    <p className="text-muted-foreground mb-4">
                      If you notice any suspicious activity or believe your account has been compromised,
                      contact us immediately at our 24/7 fraud hotline:
                    </p>
                    <p className="text-2xl font-bold text-red-400 mb-2">+1 (555) 796-8737</p>
                    <p className="text-sm text-muted-foreground">
                      Or email: <a href="mailto:fraud@synthwave.cu" className="text-secondary hover:underline">fraud@synthwave.cu</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Certifications & Compliance</h2>
              <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
                  <div>
                    <h3 className="font-display text-white font-bold mb-2">NCUA Insured</h3>
                    <p className="text-sm">Your deposits are insured up to $250,000 by the Neon Credit Union Administration</p>
                  </div>
                  <div>
                    <h3 className="font-display text-white font-bold mb-2">PCI-DSS Compliant</h3>
                    <p className="text-sm">Level 1 certification for payment card industry data security standards</p>
                  </div>
                  <div>
                    <h3 className="font-display text-white font-bold mb-2">SOC 2 Type II</h3>
                    <p className="text-sm">Independently audited security, availability, and confidentiality controls</p>
                  </div>
                  <div>
                    <h3 className="font-display text-white font-bold mb-2">ISO 27001</h3>
                    <p className="text-sm">International standard for information security management</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Questions About Security?</h2>
              <p className="text-muted-foreground mb-4">
                Our security team is here to help. Contact us for more information about how we protect
                your account or to report a security concern.
              </p>
              <a
                href="mailto:security@synthwave.cu"
                className="inline-block border border-secondary text-secondary px-6 py-2 rounded hover:bg-secondary hover:text-black transition-all duration-300"
              >
                Contact Security Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
