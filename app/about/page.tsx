'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiShieldCheck,
  HiLightningBolt,
  HiUserGroup,
  HiGlobe,
  HiHeart,
  HiChartBar,
  HiX,
  HiMenu,
} from 'react-icons/hi'
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'

/* ------------------------------------------------------------------ */
/*  Shared Navigation                                                   */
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
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/">
              <Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-6 text-sm font-medium hover:opacity-90 transition-opacity shadow-md shadow-primary/20">
                Home
              </Button>
            </Link>
          </div>

          <button className="md:hidden text-foreground p-2 rounded-lg hover:bg-white/[0.05] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-[24px] border-b border-white/[0.08] px-4 pb-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block w-full text-left py-3 text-sm text-muted-foreground hover:text-foreground transition-colors" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <Button className="w-full mt-2 bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full text-sm font-medium">
              Home
            </Button>
          </Link>
        </div>
      )}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                <HiOutlineCloud className="w-5 h-5 text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground tracking-tight">CloudSight</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Real-time AWS cost intelligence. Understand, forecast, and control your cloud spend.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Features', href: '/#features' },
                { label: 'Pricing', href: '/#pricing' },
                { label: 'Documentation', href: '/docs' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Careers', href: '/careers' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200">
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-secondary/60 border border-white/[0.06] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200">
                <FaGithub className="w-4 h-4" />
              </a>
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
  )
}

/* ------------------------------------------------------------------ */
/*  About Page                                                          */
/* ------------------------------------------------------------------ */
export default function AboutPage() {
  const team = [
    { name: 'Amara Okafor', role: 'CEO & Co-founder', bio: 'Former AWS Solutions Architect with 12 years in cloud infrastructure. Led cost optimization at two Fortune 500 companies before founding CloudSight.' },
    { name: 'David Chen', role: 'CTO & Co-founder', bio: 'PhD in Distributed Systems from MIT. Previously built real-time analytics platforms at Datadog and New Relic.' },
    { name: 'Priya Sharma', role: 'VP of Engineering', bio: 'Ex-Google SRE lead. Specializes in building zero-latency middleware and high-throughput data pipelines.' },
    { name: 'James Whitfield', role: 'Head of Product', bio: '10 years of product leadership at fintech startups. Passionate about making complex financial data accessible.' },
    { name: 'Sofia Martinez', role: 'Head of ML', bio: 'Former research scientist at DeepMind. Leads the ML forecasting team that powers CloudSight predictions.' },
    { name: 'Alex Nakamura', role: 'Head of Design', bio: 'Award-winning UX designer. Previously led design at Figma and Stripe, focused on data visualization.' },
  ]

  const values = [
    { icon: HiLightningBolt, title: 'Speed First', desc: 'We obsess over performance. Our middleware adds zero latency because we believe monitoring should never slow you down.' },
    { icon: HiShieldCheck, title: 'Trust & Transparency', desc: 'Read-only access, SOC2 compliance, and full audit trails. Your data security is non-negotiable.' },
    { icon: HiHeart, title: 'Customer Obsession', desc: 'Every feature we build starts with a customer conversation. We ship what matters, not what looks impressive.' },
    { icon: HiGlobe, title: 'Open Ecosystem', desc: 'We integrate with the tools you already use. No vendor lock-in, no proprietary formats, full API access.' },
  ]

  const milestones = [
    { year: '2021', event: 'Founded in San Francisco by Amara & David after seeing the cloud cost crisis firsthand.' },
    { year: '2022', event: 'Launched beta with 50 early adopters. Secured $4.2M seed funding from Sequoia Capital.' },
    { year: '2023', event: 'Series A of $18M led by a16z. Crossed 200 customers and 10,000 monitored AWS accounts.' },
    { year: '2024', event: '500+ customers worldwide. Launched ML forecasting engine with 95% accuracy. SOC2 Type II certified.' },
  ]

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <PageNavigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-primary/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-violet-500/[0.05] blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            Our Story
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight tracking-tight">
            Making cloud costs
            <br />
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">transparent for everyone.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We started CloudSight because we believed no engineering team should be surprised by their AWS bill.
            Our mission is to make cloud cost intelligence accessible, real-time, and effortless.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '500+', label: 'Customers' },
            { value: '$120M+', label: 'Savings Identified' },
            { value: '10,000+', label: 'AWS Accounts' },
            { value: '99.99%', label: 'Uptime SLA' },
          ].map((stat) => (
            <div key={stat.label} className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-primary/20 transition-all duration-300">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              What Drives Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Our Values</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              The principles that guide every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.02] to-background/0 pointer-events-none" />
        <div className="max-w-3xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              Our Journey
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-[28px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
            <div className="space-y-10">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center relative z-10">
                    <span className="text-sm font-bold text-primary">{m.year}</span>
                  </div>
                  <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 flex-1 hover:border-primary/20 transition-all duration-300">
                    <p className="text-sm text-foreground/90 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              Leadership
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Meet the Team</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              World-class engineers and leaders building the future of cloud cost intelligence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/25 to-blue-400/15 flex items-center justify-center mb-5">
                  <span className="text-2xl font-bold text-primary">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary/80 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-primary/15 to-blue-400/10 border border-primary/30 rounded-3xl p-12">
            <HiUserGroup className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Join Us on Our Mission</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              We are hiring across engineering, product, and sales. Help us make cloud costs transparent for every team.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/careers">
                <Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-8 py-6 text-base font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                  View Open Roles
                  <HiArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="rounded-full px-8 py-6 text-base font-medium border-white/[0.15] text-foreground hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
