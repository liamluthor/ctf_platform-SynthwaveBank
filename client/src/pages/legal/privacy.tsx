import React from "react";
import { Layout } from "@/components/layout";
import { Eye, Shield, Database, Users } from "lucide-react";

export default function Privacy() {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground mb-12">Last Updated: January 1, 2084</p>

            <div className="prose prose-invert max-w-none">
              <div className="mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  At Synthwave Credit Union, your privacy is paramount. This policy explains how we collect,
                  use, protect, and share your personal information. We are committed to transparency and
                  giving you control over your data.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Database className="h-6 w-6 text-secondary" />
                  Information We Collect
                </h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-4 text-muted-foreground">
                    <div>
                      <h3 className="font-display text-white font-bold mb-2">Personal Information</h3>
                      <p className="text-sm">Name, address, email, phone number, date of birth, Social Security number, and government-issued ID</p>
                    </div>
                    <div>
                      <h3 className="font-display text-white font-bold mb-2">Financial Information</h3>
                      <p className="text-sm">Account numbers, transaction history, credit history, income, and employment information</p>
                    </div>
                    <div>
                      <h3 className="font-display text-white font-bold mb-2">Technical Information</h3>
                      <p className="text-sm">IP address, device type, browser type, operating system, and app usage data</p>
                    </div>
                    <div>
                      <h3 className="font-display text-white font-bold mb-2">Biometric Data</h3>
                      <p className="text-sm">Fingerprints, facial recognition data, and voice patterns (only with your explicit consent)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Eye className="h-6 w-6 text-primary" />
                  How We Use Your Information
                </h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <ul className="space-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Provide, maintain, and improve our banking services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Process transactions and send related information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Verify your identity and prevent fraud</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Comply with legal and regulatory requirements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Send you technical notices, updates, and support messages</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Respond to your comments and questions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Analyze usage patterns to improve user experience</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Users className="h-6 w-6 text-secondary" />
                  Information Sharing
                </h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground mb-4">
                    We do not sell your personal information. We may share your information only in the following circumstances:
                  </p>
                  <ul className="space-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong className="text-white">With your consent:</strong> When you authorize us to share information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong className="text-white">Service providers:</strong> Third parties who help us operate our services (e.g., payment processors, cloud providers)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong className="text-white">Legal compliance:</strong> When required by law, regulation, or legal process</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span><strong className="text-white">Business transfers:</strong> In connection with a merger, acquisition, or sale of assets</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Your Privacy Rights
                </h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground mb-4">You have the right to:</p>
                  <ul className="space-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Access and receive a copy of your personal information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Correct inaccurate or incomplete information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Request deletion of your information (subject to legal requirements)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Opt out of marketing communications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Withdraw consent for biometric data collection</span>
                    </li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">
                    To exercise these rights, contact us at{" "}
                    <a href="mailto:privacy@synthwave.cu" className="text-secondary hover:underline">
                      privacy@synthwave.cu
                    </a>
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Data Security</h2>
                <p className="text-muted-foreground mb-4">
                  We implement industry-leading security measures including 256-bit quantum encryption,
                  multi-factor authentication, and continuous monitoring to protect your information from
                  unauthorized access, disclosure, or destruction.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Cookies & Tracking</h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies and similar technologies to enhance your experience, analyze usage, and
                  prevent fraud. You can control cookie preferences through your browser settings.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Children's Privacy</h2>
                <p className="text-muted-foreground mb-4">
                  Our services are not intended for individuals under 18. We do not knowingly collect
                  personal information from children without parental consent.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">International Transfers</h2>
                <p className="text-muted-foreground mb-4">
                  Your information may be transferred to and processed in countries other than your own.
                  We ensure appropriate safeguards are in place for international data transfers.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
                <p className="text-muted-foreground mb-4">
                  We may update this policy periodically. We will notify you of significant changes via
                  email or through our app. Continued use of our services constitutes acceptance of the
                  updated policy.
                </p>
              </div>

              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Contact Us</h2>
                <p className="text-muted-foreground mb-4">
                  For questions about this privacy policy or our privacy practices:
                </p>
                <div className="text-white space-y-2">
                  <p>
                    Email:{" "}
                    <a href="mailto:privacy@synthwave.cu" className="text-secondary hover:underline">
                      privacy@synthwave.cu
                    </a>
                  </p>
                  <p>Phone: +1 (555) 796-7748</p>
                  <p className="text-sm text-muted-foreground mt-4">
                    Privacy Office<br />
                    Synthwave Credit Union<br />
                    123 Synthwave Plaza, Suite 300<br />
                    Neo-Miami, FL 33180
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
