'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiShieldCheck,
  HiLightningBolt,
  HiCode,
  HiBookOpen,
  HiCog,
  HiSearch,
  HiTerminal,
  HiDatabase,
  HiChartBar,
  HiBell,
  HiKey,
  HiX,
  HiMenu,
  HiClipboardCopy,
  HiCheck,
  HiExternalLink,
} from 'react-icons/hi'
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */
function PageNavigation() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Docs', href: '/docs' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-card/80 backdrop-blur-[24px] border-b border-white/[0.08] shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors duration-300">
              <HiOutlineCloud className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">CloudSight</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary hover:after:w-full after:transition-all after:duration-300">
                {l.label}
              </Link>
            ))}
            <Link href="/"><Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-6 text-sm font-medium hover:opacity-90 transition-opacity shadow-md shadow-primary/20">Home</Button></Link>
          </div>
          <button className="md:hidden text-foreground p-2 rounded-lg hover:bg-white/[0.05] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-[24px] border-b border-white/[0.08] px-4 pb-4">
          {links.map((l) => (<Link key={l.href} href={l.href} className="block w-full text-left py-3 text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMobileOpen(false)}>{l.label}</Link>))}
          <Link href="/" onClick={() => setMobileOpen(false)}><Button className="w-full mt-2 bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full text-sm font-medium">Home</Button></Link>
        </div>
      )}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/*  Code Block                                                          */
/* ------------------------------------------------------------------ */
function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group rounded-xl overflow-hidden border border-white/[0.08] bg-secondary/50">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] bg-secondary/80">
        <span className="text-xs text-muted-foreground font-mono">{language}</span>
        <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
          {copied ? <HiCheck className="w-3.5 h-3.5 text-accent" /> : <HiClipboardCopy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="text-foreground/90 font-mono">{code}</code>
      </pre>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Docs Page                                                           */
/* ------------------------------------------------------------------ */
export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('quickstart')
  const [searchQuery, setSearchQuery] = useState('')

  const sidebar = [
    { id: 'quickstart', label: 'Quick Start', icon: HiLightningBolt },
    { id: 'authentication', label: 'Authentication', icon: HiKey },
    { id: 'api-reference', label: 'API Reference', icon: HiCode },
    { id: 'sdks', label: 'SDKs & Libraries', icon: HiTerminal },
    { id: 'cost-monitoring', label: 'Cost Monitoring', icon: HiChartBar },
    { id: 'alerts', label: 'Alerts & Budgets', icon: HiBell },
    { id: 'data-export', label: 'Data Export', icon: HiDatabase },
    { id: 'configuration', label: 'Configuration', icon: HiCog },
  ]

  const filteredSidebar = searchQuery
    ? sidebar.filter((s) => s.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : sidebar

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <PageNavigation />

      {/* Hero */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[10%] right-[5%] w-96 h-96 rounded-full bg-primary/[0.05] blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <HiBookOpen className="w-3.5 h-3.5 mr-1.5 inline-block" />
            Documentation
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            Developer Documentation
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to integrate CloudSight into your infrastructure and start optimizing costs.
          </p>
        </div>
      </section>

      {/* Main Docs Area */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-24 bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-4">
              <div className="relative mb-4">
                <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search docs..."
                  className="pl-9 bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                />
              </div>
              <nav className="space-y-1">
                {filteredSidebar.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${activeSection === item.id ? 'bg-primary/15 text-primary font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.03]'}`}
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 md:p-10">
              {activeSection === 'quickstart' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Quick Start Guide</h2>
                    <p className="text-muted-foreground">Get CloudSight running in under 5 minutes with these steps.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">1</span>
                        Install the CLI
                      </h3>
                      <CodeBlock language="bash" code={`# Install CloudSight CLI globally
npm install -g @cloudsight/cli

# Verify installation
cloudsight --version`} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">2</span>
                        Connect Your AWS Account
                      </h3>
                      <CodeBlock language="bash" code={`# Initialize CloudSight with your API key
cloudsight init --api-key YOUR_API_KEY

# Connect AWS account (creates read-only IAM role)
cloudsight connect aws --region us-east-1

# Verify connection
cloudsight status`} />
                      <div className="mt-3 flex items-start gap-2 bg-primary/5 border border-primary/20 rounded-xl p-4">
                        <HiShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">CloudSight only requires read-only IAM permissions. We never modify your AWS resources.</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">3</span>
                        Start Monitoring
                      </h3>
                      <CodeBlock language="bash" code={`# Start the monitoring agent
cloudsight monitor start

# View real-time costs
cloudsight costs --live

# Open the dashboard
cloudsight dashboard`} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">4</span>
                        Using the SDK
                      </h3>
                      <CodeBlock language="typescript" code={`import { CloudSight } from '@cloudsight/sdk';

const client = new CloudSight({
  apiKey: process.env.CLOUDSIGHT_API_KEY,
});

// Get current month costs
const costs = await client.costs.current({
  groupBy: 'service',
  granularity: 'daily',
});

console.log('Total spend:', costs.total);
console.log('By service:', costs.breakdown);

// Set up a budget alert
await client.alerts.create({
  name: 'Monthly Budget Alert',
  threshold: 5000,
  currency: 'USD',
  channels: ['slack', 'email'],
});`} />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'authentication' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Authentication</h2>
                    <p className="text-muted-foreground">Securely authenticate with the CloudSight API using API keys or OAuth tokens.</p>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">API Key Authentication</h3>
                      <p className="text-sm text-muted-foreground mb-4">Include your API key in the Authorization header of every request.</p>
                      <CodeBlock language="bash" code={`curl -X GET https://api.cloudsight.io/v1/costs \\
  -H "Authorization: Bearer cs_live_xxxxxxxxxxxx" \\
  -H "Content-Type: application/json"`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Managing API Keys</h3>
                      <p className="text-sm text-muted-foreground mb-4">You can create and revoke API keys from the dashboard or CLI.</p>
                      <CodeBlock language="bash" code={`# Create a new API key
cloudsight keys create --name "Production" --scope read

# List all keys
cloudsight keys list

# Revoke a key
cloudsight keys revoke cs_live_xxxxxxxxxxxx`} />
                    </div>
                    <div className="flex items-start gap-2 bg-yellow-400/5 border border-yellow-400/20 rounded-xl p-4">
                      <HiShieldCheck className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground">Never expose API keys in client-side code. Use environment variables and server-side proxies.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'api-reference' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">API Reference</h2>
                    <p className="text-muted-foreground">Complete REST API documentation for the CloudSight platform.</p>
                  </div>
                  <div className="space-y-6">
                    {[
                      { method: 'GET', path: '/v1/costs', desc: 'Retrieve cost data with filters and grouping options.' },
                      { method: 'GET', path: '/v1/costs/forecast', desc: 'Get ML-powered cost forecasts for the next 30/60/90 days.' },
                      { method: 'GET', path: '/v1/anomalies', desc: 'List detected cost anomalies with severity and impact.' },
                      { method: 'POST', path: '/v1/alerts', desc: 'Create a new budget alert with notification channels.' },
                      { method: 'GET', path: '/v1/accounts', desc: 'List connected AWS accounts and their status.' },
                      { method: 'GET', path: '/v1/reports', desc: 'Generate and download cost reports in CSV or PDF.' },
                    ].map((endpoint) => (
                      <div key={endpoint.path} className="bg-secondary/40 border border-white/[0.06] rounded-xl p-5 hover:border-primary/20 transition-all duration-200">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className={`text-xs font-mono rounded-md px-2 py-0.5 ${endpoint.method === 'GET' ? 'bg-accent/15 text-accent border-accent/30' : 'bg-blue-400/15 text-blue-400 border-blue-400/30'}`}>
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm font-mono text-foreground">{endpoint.path}</code>
                        </div>
                        <p className="text-sm text-muted-foreground">{endpoint.desc}</p>
                      </div>
                    ))}
                    <p className="text-sm text-muted-foreground">
                      Base URL: <code className="bg-secondary/60 px-2 py-0.5 rounded text-primary font-mono">https://api.cloudsight.io</code>
                    </p>
                  </div>
                </div>
              )}

              {activeSection === 'sdks' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">SDKs & Libraries</h2>
                    <p className="text-muted-foreground">Official client libraries for popular programming languages.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { lang: 'Node.js / TypeScript', pkg: '@cloudsight/sdk', install: 'npm install @cloudsight/sdk' },
                      { lang: 'Python', pkg: 'cloudsight-python', install: 'pip install cloudsight' },
                      { lang: 'Go', pkg: 'go-cloudsight', install: 'go get github.com/cloudsight/go-sdk' },
                      { lang: 'Terraform', pkg: 'terraform-provider', install: 'terraform init (see provider docs)' },
                    ].map((sdk) => (
                      <div key={sdk.lang} className="bg-secondary/40 border border-white/[0.06] rounded-xl p-5 hover:border-primary/20 transition-all duration-200">
                        <h4 className="text-base font-semibold text-foreground mb-1">{sdk.lang}</h4>
                        <p className="text-xs text-muted-foreground mb-3 font-mono">{sdk.pkg}</p>
                        <code className="text-xs bg-secondary/80 px-3 py-1.5 rounded-lg text-primary font-mono block">{sdk.install}</code>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'cost-monitoring' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Cost Monitoring</h2>
                    <p className="text-muted-foreground">Set up real-time cost monitoring across all your AWS services.</p>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Real-time Dashboard</h3>
                      <p className="text-sm text-muted-foreground mb-4">Once connected, CloudSight automatically tracks costs across EC2, S3, RDS, Lambda, and 200+ other AWS services. Data refreshes every 60 seconds.</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Querying Costs</h3>
                      <CodeBlock language="typescript" code={`const costs = await client.costs.query({
  startDate: '2024-01-01',
  endDate: '2024-01-31',
  groupBy: ['service', 'region'],
  granularity: 'daily',
  filters: {
    services: ['AmazonEC2', 'AmazonRDS'],
    regions: ['us-east-1', 'eu-west-1'],
  },
});`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Cost Allocation Tags</h3>
                      <p className="text-sm text-muted-foreground">CloudSight automatically discovers and tracks AWS cost allocation tags. Use them to group costs by team, project, or environment.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'alerts' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Alerts & Budgets</h2>
                    <p className="text-muted-foreground">Configure automated alerts for budget thresholds and anomalies.</p>
                  </div>
                  <div className="space-y-6">
                    <CodeBlock language="typescript" code={`// Create a budget alert
await client.alerts.create({
  type: 'budget',
  name: 'Q1 Infrastructure Budget',
  threshold: 25000,
  thresholdType: 'absolute', // or 'percentage'
  period: 'monthly',
  channels: [
    { type: 'slack', webhook: 'https://hooks.slack.com/...' },
    { type: 'email', address: 'devops@company.com' },
    { type: 'pagerduty', routingKey: 'xxxx' },
  ],
});

// Create an anomaly alert
await client.alerts.create({
  type: 'anomaly',
  name: 'Cost Spike Detection',
  sensitivity: 'medium', // low, medium, high
  services: ['AmazonEC2', 'AmazonRDS'],
  channels: [
    { type: 'slack', webhook: 'https://hooks.slack.com/...' },
  ],
});`} />
                  </div>
                </div>
              )}

              {activeSection === 'data-export' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Data Export</h2>
                    <p className="text-muted-foreground">Export cost data for custom reporting and analysis.</p>
                  </div>
                  <div className="space-y-6">
                    <CodeBlock language="typescript" code={`// Export cost data to CSV
const csvUrl = await client.exports.create({
  format: 'csv',
  dateRange: { start: '2024-01-01', end: '2024-03-31' },
  groupBy: ['service', 'account'],
  includeForecasts: true,
});

// Schedule recurring exports
await client.exports.schedule({
  frequency: 'weekly',
  format: 'csv',
  destination: {
    type: 's3',
    bucket: 'my-reports-bucket',
    prefix: 'cloudsight/',
  },
});`} />
                  </div>
                </div>
              )}

              {activeSection === 'configuration' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Configuration</h2>
                    <p className="text-muted-foreground">Advanced configuration options for the CloudSight agent.</p>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Configuration File</h3>
                      <CodeBlock language="yaml" code={`# cloudsight.yaml
version: "1.0"
api_key: \${CLOUDSIGHT_API_KEY}

monitoring:
  interval: 60s
  services:
    - AmazonEC2
    - AmazonRDS
    - AmazonS3
    - AWSLambda

alerts:
  default_channels:
    - type: slack
      webhook: \${SLACK_WEBHOOK_URL}

export:
  format: csv
  schedule: "0 8 * * MON"  # Every Monday at 8 AM
  destination:
    type: s3
    bucket: reports-bucket`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Environment Variables</h3>
                      <div className="space-y-2">
                        {[
                          { name: 'CLOUDSIGHT_API_KEY', desc: 'Your API key for authentication' },
                          { name: 'CLOUDSIGHT_REGION', desc: 'Primary AWS region (default: us-east-1)' },
                          { name: 'CLOUDSIGHT_LOG_LEVEL', desc: 'Logging verbosity: debug, info, warn, error' },
                          { name: 'CLOUDSIGHT_PROXY', desc: 'HTTP proxy for outbound connections' },
                        ].map((env) => (
                          <div key={env.name} className="flex items-start gap-3 bg-secondary/30 rounded-lg p-3">
                            <code className="text-xs font-mono text-primary bg-secondary/80 px-2 py-0.5 rounded flex-shrink-0">{env.name}</code>
                            <span className="text-sm text-muted-foreground">{env.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center"><HiOutlineCloud className="w-5 h-5 text-primary" /></div>
                <span className="text-lg font-bold text-foreground tracking-tight">CloudSight</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">Real-time AWS cost intelligence.</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-2.5">
                {[{ label: 'Features', href: '/#features' }, { label: 'Pricing', href: '/#pricing' }, { label: 'Documentation', href: '/docs' }].map((link) => (
                  <li key={link.label}><Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2.5">
                {[{ label: 'About', href: '/about' }, { label: 'Blog', href: '/blog' }, { label: 'Careers', href: '/careers' }, { label: 'Contact', href: '/contact' }].map((link) => (
                  <li key={link.label}><Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200"><FaTwitter className="w-4 h-4" /></a>
                <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200"><FaLinkedin className="w-4 h-4" /></a>
                <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200"><FaGithub className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">2024 CloudSight. All rights reserved.</p>
            <div className="flex gap-6">
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</button>
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
