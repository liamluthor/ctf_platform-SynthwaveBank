import React from "react";
import { Layout } from "@/components/layout";
import { TrendingUp, DollarSign, Users, Award, FileText, Calendar } from "lucide-react";

export default function InvestorRelations() {
  const financialHighlights = [
    {
      metric: "Total Assets",
      value: "$4.2B",
      change: "+18% YoY",
      positive: true,
    },
    {
      metric: "Member Deposits",
      value: "$3.8B",
      change: "+22% YoY",
      positive: true,
    },
    {
      metric: "Net Income",
      value: "$142M",
      change: "+15% YoY",
      positive: true,
    },
    {
      metric: "Total Members",
      value: "2.5M",
      change: "+320K YoY",
      positive: true,
    },
  ];

  const reports = [
    {
      title: "Q3 2084 Earnings Report",
      date: "October 15, 2084",
      type: "Quarterly",
    },
    {
      title: "Annual Report 2083",
      date: "March 1, 2084",
      type: "Annual",
    },
    {
      title: "Q2 2084 Earnings Report",
      date: "July 15, 2084",
      type: "Quarterly",
    },
    {
      title: "Sustainability Report 2083",
      date: "April 22, 2084",
      type: "Special",
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-b from-black via-purple-900/20 to-black min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-5xl font-bold text-white mb-6 glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Investor Relations
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
              Building sustainable growth through innovation, member focus, and financial excellence.
              Discover why Synthwave Credit Union is the leading financial institution in the retro-future economy.
            </p>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Financial Highlights</h2>
              <div className="grid md:grid-cols-4 gap-6">
                {financialHighlights.map((item, index) => (
                  <div
                    key={index}
                    className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur"
                  >
                    <div className="text-sm text-muted-foreground mb-2">{item.metric}</div>
                    <div className="font-display text-3xl font-bold text-white mb-2">{item.value}</div>
                    <div className={`text-sm ${item.positive ? 'text-secondary' : 'text-red-400'} flex items-center gap-1`}>
                      <TrendingUp className="h-4 w-4" />
                      {item.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Investment Thesis</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <DollarSign className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="font-display text-xl font-bold text-white mb-2">Strong Financial Position</h3>
                  <p className="text-muted-foreground text-sm">
                    With a Tier 1 capital ratio of 12.8% and loan-to-deposit ratio of 78%, we maintain
                    industry-leading financial strength while driving growth.
                  </p>
                </div>

                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-display text-xl font-bold text-white mb-2">Rapid Member Growth</h3>
                  <p className="text-muted-foreground text-sm">
                    Adding 320,000 new members annually with a 94% retention rate. Our member-first
                    approach drives sustainable, organic growth.
                  </p>
                </div>

                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <Award className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="font-display text-xl font-bold text-white mb-2">Technology Leadership</h3>
                  <p className="text-muted-foreground text-sm">
                    First credit union to deploy quantum encryption, neural banking interfaces, and
                    real-time cross-metaverse transactions. Our tech stack is our competitive moat.
                  </p>
                </div>

                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <TrendingUp className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-display text-xl font-bold text-white mb-2">Diversified Revenue</h3>
                  <p className="text-muted-foreground text-sm">
                    Revenue streams across traditional banking, crypto services, metaverse finance,
                    and emerging digital assets reduce risk and maximize opportunity.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Recent Reports</h2>
              <div className="space-y-4">
                {reports.map((report, index) => (
                  <div
                    key={index}
                    className="border border-white/10 rounded-lg p-6 bg-black/40 backdrop-blur hover:border-secondary/50 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <FileText className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-display text-lg font-bold text-white mb-1">{report.title}</h3>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {report.date}
                            </span>
                            <span className="text-secondary">{report.type}</span>
                          </div>
                        </div>
                      </div>
                      <button className="border border-secondary text-secondary px-6 py-2 rounded hover:bg-secondary hover:text-black transition-all duration-300 whitespace-nowrap">
                        Download PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Upcoming Events</h2>
              <div className="space-y-4">
                <div className="border border-primary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="flex items-start gap-4">
                    <div className="bg-secondary/20 rounded p-3 flex-shrink-0">
                      <Calendar className="h-6 w-6 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-bold text-white mb-1">Q4 2084 Earnings Call</h3>
                      <p className="text-sm text-muted-foreground mb-2">January 15, 2085 at 10:00 AM EST</p>
                      <p className="text-sm text-muted-foreground">
                        Join CEO Nova Sterling and CFO Axel Chromatic as they discuss Q4 results and 2085 outlook.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-secondary/30 rounded-lg p-6 bg-black/40 backdrop-blur">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/20 rounded p-3 flex-shrink-0">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-bold text-white mb-1">Annual Shareholders Meeting</h3>
                      <p className="text-sm text-muted-foreground mb-2">March 20, 2085 at 2:00 PM EST</p>
                      <p className="text-sm text-muted-foreground">
                        Virtual and in-person attendance available. Location: Synthwave Plaza, Neo-Miami.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold text-white mb-8 glow-text">Governance</h2>
              <div className="border border-white/10 rounded-lg p-8 bg-black/40 backdrop-blur">
                <p className="text-muted-foreground mb-6">
                  Synthwave Credit Union is committed to the highest standards of corporate governance,
                  transparency, and accountability. Our Board of Directors brings deep expertise across
                  finance, technology, and regulatory compliance.
                </p>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <h4 className="font-display text-white font-bold mb-2">Board of Directors</h4>
                    <p className="text-sm text-muted-foreground">9 independent directors</p>
                  </div>
                  <div>
                    <h4 className="font-display text-white font-bold mb-2">Audit Committee</h4>
                    <p className="text-sm text-muted-foreground">Meets quarterly</p>
                  </div>
                  <div>
                    <h4 className="font-display text-white font-bold mb-2">Compliance</h4>
                    <p className="text-sm text-muted-foreground">NCUA certified</p>
                  </div>
                </div>
                <button className="border border-secondary text-secondary px-6 py-2 rounded hover:bg-secondary hover:text-black transition-all duration-300">
                  View Corporate Governance
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-8 border border-primary/30">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Investor Contact</h2>
              <p className="text-muted-foreground mb-6">
                For investor inquiries, financial reports, or to schedule a meeting with our IR team,
                please contact us:
              </p>
              <div className="space-y-2 text-white mb-6">
                <p>
                  <span className="text-muted-foreground">Email:</span>{" "}
                  <a href="mailto:investors@synthwave.cu" className="text-secondary hover:underline">
                    investors@synthwave.cu
                  </a>
                </p>
                <p>
                  <span className="text-muted-foreground">Phone:</span>{" "}
                  <a href="tel:+1-555-SYNTH-IR" className="text-secondary hover:underline">
                    +1 (555) 796-8447
                  </a>
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">Synthwave Credit Union</p>
                <p className="mb-2">Investor Relations Department</p>
                <p className="mb-2">123 Synthwave Plaza, Suite 500</p>
                <p>Neo-Miami, FL 33180</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
