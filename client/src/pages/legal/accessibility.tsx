import React from "react";
import { Layout } from "@/components/layout";
import { Accessibility, Eye, Ear, Keyboard, MousePointer } from "lucide-react";

export default function AccessibilityPage() {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Accessibility className="h-12 w-12 text-secondary" />
              <h1 className="font-display text-5xl font-bold text-white glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Accessibility
              </h1>
            </div>
            <p className="text-xl text-muted-foreground mb-12">
              Synthwave Credit Union is committed to ensuring digital accessibility for everyone, including
              people with disabilities. We continually improve the user experience and apply relevant
              accessibility standards.
            </p>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Our Commitment</h2>
              <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-4">
                  We strive to conform to Level AA of the Web Content Accessibility Guidelines (WCAG) 2.1.
                  These guidelines explain how to make web content more accessible for people with disabilities
                  and user-friendly for everyone.
                </p>
                <p className="text-muted-foreground">
                  Our website and mobile applications are designed to be perceivable, operable, understandable,
                  and robust for all users, regardless of their abilities or the technologies they use.
                </p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Accessibility Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <Eye className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="font-display text-lg font-bold text-white mb-2">Visual Accessibility</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>High contrast color schemes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Adjustable text size and spacing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Screen reader compatibility</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Alt text for all images and icons</span>
                    </li>
                  </ul>
                </div>

                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <Keyboard className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-display text-lg font-bold text-white mb-2">Keyboard Navigation</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Full keyboard navigation support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Visible focus indicators</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Logical tab order</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Skip navigation links</span>
                    </li>
                  </ul>
                </div>

                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <Ear className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="font-display text-lg font-bold text-white mb-2">Audio & Video</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Captions for video content</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Transcripts available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Visual alerts as alternative to sounds</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Volume controls</span>
                    </li>
                  </ul>
                </div>

                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <MousePointer className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-display text-lg font-bold text-white mb-2">Interaction</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Touch-friendly interface</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Sufficient click/tap target sizes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Clear error messages and instructions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Consistent navigation patterns</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Assistive Technology Support</h2>
              <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-4">
                  Our platform is designed to work with commonly used assistive technologies, including:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground text-sm">
                  <div>
                    <h4 className="text-white font-bold mb-2">Screen Readers</h4>
                    <ul className="space-y-1">
                      <li>• JAWS</li>
                      <li>• NVDA</li>
                      <li>• VoiceOver (macOS/iOS)</li>
                      <li>• TalkBack (Android)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Other Tools</h4>
                    <ul className="space-y-1">
                      <li>• Screen magnification software</li>
                      <li>• Speech recognition software</li>
                      <li>• Alternative input devices</li>
                      <li>• Browser accessibility features</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Mobile App Accessibility</h2>
              <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-4">
                  Our mobile applications for iOS and Android include:
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Full VoiceOver and TalkBack support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Dynamic Type support for text resizing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Reduce Motion support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>High contrast mode</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Biometric authentication alternatives</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Third-Party Content</h2>
              <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground">
                  While we strive to ensure accessibility across our entire platform, some third-party content
                  or services may not be fully under our control. We work with our partners to improve
                  accessibility wherever possible and welcome feedback on any accessibility barriers you encounter.
                </p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Ongoing Efforts</h2>
              <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-4">
                  Accessibility is an ongoing effort. We regularly:
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Conduct accessibility audits and testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Train our staff on accessibility best practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Update our technology to support new assistive features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Review and address user feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Partner with accessibility experts and advocates</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 glow-text">Feedback & Assistance</h2>
              <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-4">
                  We welcome your feedback on the accessibility of our services. If you encounter any
                  accessibility barriers or have suggestions for improvement, please let us know.
                </p>
                <p className="text-muted-foreground mb-4">
                  If you need assistance accessing any content or using any features on our platform,
                  our support team is available 24/7 to help.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Contact Accessibility Team</h2>
              <p className="text-muted-foreground mb-6">
                For accessibility-related inquiries, feedback, or to request accommodations:
              </p>
              <div className="text-white space-y-2">
                <p>
                  Email:{" "}
                  <a href="mailto:accessibility@synthwave.cu" className="text-secondary hover:underline">
                    accessibility@synthwave.cu
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a href="tel:+1-555-796-2227" className="text-secondary hover:underline">
                    +1 (555) 796-2227
                  </a>
                </p>
                <p>
                  TTY:{" "}
                  <a href="tel:711" className="text-secondary hover:underline">
                    711
                  </a>
                </p>
                <p className="text-sm text-muted-foreground mt-4">
                  Accessibility Department<br />
                  Synthwave Credit Union<br />
                  123 Synthwave Plaza, Suite 200<br />
                  Neo-Miami, FL 33180
                </p>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  We aim to respond to accessibility feedback within 3 business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
