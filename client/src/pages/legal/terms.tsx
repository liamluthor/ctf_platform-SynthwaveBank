import React from "react";
import { Layout } from "@/components/layout";
import { FileText } from "lucide-react";

export default function Terms() {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-sm text-muted-foreground mb-12">
              Effective Date: January 1, 2084 | Version 3.2
            </p>

            <div className="prose prose-invert max-w-none">
              <div className="mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Welcome to Synthwave Credit Union. By accessing or using our services, you agree to be
                  bound by these Terms of Service. Please read them carefully.
                </p>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-secondary" />
                  1. Acceptance of Terms
                </h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm">
                    By creating an account, accessing our website, or using our mobile applications, you
                    acknowledge that you have read, understood, and agree to be bound by these Terms of
                    Service and our Privacy Policy. If you do not agree, you may not use our services.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">2. Eligibility</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm mb-3">
                    To use Synthwave Credit Union services, you must:
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Be at least 18 years of age</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Have the legal capacity to enter into a binding contract</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Provide accurate and complete registration information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Not be prohibited from using our services under applicable law</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">3. Account Responsibilities</h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-3 text-muted-foreground text-sm">
                    <p><strong className="text-white">Account Security:</strong> You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
                    <p><strong className="text-white">Accurate Information:</strong> You must keep your account information current and accurate.</p>
                    <p><strong className="text-white">Unauthorized Access:</strong> Notify us immediately if you suspect unauthorized access to your account.</p>
                    <p><strong className="text-white">One Account Per Person:</strong> Each person may maintain only one primary account unless otherwise approved.</p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">4. Prohibited Activities</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm mb-3">You agree not to:</p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Use our services for any illegal purpose or in violation of any laws</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Engage in fraudulent, deceptive, or misleading activities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Attempt to gain unauthorized access to our systems or other user accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Interfere with or disrupt the integrity or performance of our services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Use automated systems to access our services without permission</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Violate any applicable anti-money laundering or counter-terrorism financing laws</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">5. Transactions</h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-3 text-muted-foreground text-sm">
                    <p><strong className="text-white">Authorization:</strong> By initiating a transaction, you authorize us to process it.</p>
                    <p><strong className="text-white">Fees:</strong> You agree to pay all applicable fees as disclosed in our fee schedule.</p>
                    <p><strong className="text-white">Disputes:</strong> Transaction disputes must be reported within 60 days of the transaction date.</p>
                    <p><strong className="text-white">Reversals:</strong> We reserve the right to reverse transactions that violate these Terms or applicable law.</p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">6. Intellectual Property</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm">
                    All content, trademarks, logos, and intellectual property on our platform are owned by
                    Synthwave Credit Union or our licensors. You may not copy, modify, distribute, or create
                    derivative works without our express written permission.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">7. Limitation of Liability</h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm mb-3">
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, SYNTHWAVE CREDIT UNION SHALL NOT BE LIABLE FOR:
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Any indirect, incidental, special, or consequential damages</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Loss of profits, data, or business opportunities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Service interruptions or system failures beyond our control</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Actions of third parties, including merchants or other financial institutions</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground text-sm mt-4">
                    Our total liability shall not exceed the amount of fees you paid in the 12 months preceding the claim.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">8. Indemnification</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm">
                    You agree to indemnify and hold harmless Synthwave Credit Union, its officers, directors,
                    employees, and agents from any claims, losses, damages, liabilities, and expenses arising
                    from your violation of these Terms or misuse of our services.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">9. Termination</h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-3 text-muted-foreground text-sm">
                    <p><strong className="text-white">By You:</strong> You may close your account at any time by contacting us.</p>
                    <p><strong className="text-white">By Us:</strong> We may suspend or terminate your account for violation of these Terms, suspected fraud, or as required by law.</p>
                    <p><strong className="text-white">Effect:</strong> Upon termination, you remain liable for any outstanding obligations.</p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">10. Dispute Resolution</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-3 text-muted-foreground text-sm">
                    <p><strong className="text-white">Informal Resolution:</strong> Contact us first to resolve disputes informally.</p>
                    <p><strong className="text-white">Arbitration:</strong> Any unresolved disputes shall be settled by binding arbitration under the American Arbitration Association rules.</p>
                    <p><strong className="text-white">Class Action Waiver:</strong> You agree to resolve disputes individually, not as part of a class action.</p>
                    <p><strong className="text-white">Governing Law:</strong> These Terms are governed by the laws of the State of Florida.</p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">11. Changes to Terms</h2>
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <p className="text-muted-foreground text-sm">
                    We may modify these Terms at any time. We will notify you of material changes via email
                    or through our app. Continued use of our services after changes constitutes acceptance
                    of the modified Terms.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-white mb-4">12. Miscellaneous</h2>
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="space-y-3 text-muted-foreground text-sm">
                    <p><strong className="text-white">Entire Agreement:</strong> These Terms constitute the entire agreement between you and Synthwave Credit Union.</p>
                    <p><strong className="text-white">Severability:</strong> If any provision is found invalid, the remaining provisions remain in effect.</p>
                    <p><strong className="text-white">Waiver:</strong> Our failure to enforce any right does not constitute a waiver of that right.</p>
                    <p><strong className="text-white">Assignment:</strong> You may not assign these Terms without our consent. We may assign our rights at any time.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
                <h2 className="font-display text-2xl font-bold text-white mb-4">Questions?</h2>
                <p className="text-muted-foreground mb-4">
                  If you have questions about these Terms of Service, please contact our legal team:
                </p>
                <div className="text-white space-y-2">
                  <p>
                    Email:{" "}
                    <a href="mailto:legal@synthwave.cu" className="text-secondary hover:underline">
                      legal@synthwave.cu
                    </a>
                  </p>
                  <p>Phone: +1 (555) 796-5342</p>
                  <p className="text-sm text-muted-foreground mt-4">
                    Legal Department<br />
                    Synthwave Credit Union<br />
                    123 Synthwave Plaza, Suite 400<br />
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
