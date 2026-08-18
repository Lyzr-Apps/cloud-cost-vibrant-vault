'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiLocationMarker,
  HiBriefcase,
  HiHeart,
  HiLightningBolt,
  HiGlobe,
  HiUserGroup,
  HiCurrencyDollar,
  HiAcademicCap,
  HiShieldCheck,
  HiDesktopComputer,
  HiX,
  HiMenu,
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
/*  Job Listings Data                                                   */
/* ------------------------------------------------------------------ */
const departments = ['All', 'Engineering', 'Product', 'Design', 'Sales', 'Operations']

const jobs = [
  {
    title: 'Senior Backend Engineer',
    department: 'Engineering',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    desc: 'Build and scale the core cost analytics engine processing billions of data points daily. Experience with Go, PostgreSQL, and distributed systems required.',
    salary: '$180K - $240K',
  },
  {
    title: 'Staff Frontend Engineer',
    department: 'Engineering',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    desc: 'Lead the development of our real-time dashboards and data visualization platform. Deep expertise in React, TypeScript, and WebGL preferred.',
    salary: '$200K - $260K',
  },
  {
    title: 'ML Engineer - Forecasting',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    desc: 'Improve and expand our ML-powered cost forecasting models. Experience with time series analysis, Python, and production ML systems.',
    salary: '$190K - $250K',
  },
  {
    title: 'Platform Engineer',
    department: 'Engineering',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    desc: 'Own our Kubernetes infrastructure, CI/CD pipelines, and developer tooling. Strong experience with AWS, Terraform, and observability tools.',
    salary: '$170K - $230K',
  },
  {
    title: 'Product Manager - Enterprise',
    department: 'Product',
    location: 'San Francisco',
    type: 'Full-time',
    desc: 'Define and drive the product roadmap for our enterprise tier. Work closely with Fortune 500 customers to understand their cloud cost challenges.',
    salary: '$160K - $210K',
  },
  {
    title: 'Senior Product Designer',
    department: 'Design',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    desc: 'Design intuitive interfaces for complex financial data. Experience with data-heavy B2B products and design systems required.',
    salary: '$160K - $200K',
  },
  {
    title: 'Enterprise Account Executive',
    department: 'Sales',
    location: 'New York / Remote',
    type: 'Full-time',
    desc: 'Close six and seven-figure deals with enterprise customers. 5+ years of B2B SaaS sales experience, ideally in DevOps or cloud infrastructure.',
    salary: '$130K - $160K + Commission',
  },
  {
    title: 'Technical Writer',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
    desc: 'Create world-class documentation, tutorials, and API references. Experience documenting technical products for developer audiences.',
    salary: '$100K - $140K',
  },
  {
    title: 'People Operations Manager',
    department: 'Operations',
    location: 'San Francisco',
    type: 'Full-time',
    desc: 'Build and scale our people programs as we grow from 40 to 100+ employees. Own recruiting, onboarding, and culture initiatives.',
    salary: '$120K - $160K',
  },
]

const perks = [
  { icon: HiCurrencyDollar, title: 'Competitive Compensation', desc: 'Top-of-market salary, equity, and annual performance bonuses.' },
  { icon: HiHeart, title: 'Health & Wellness', desc: 'Full medical, dental, and vision coverage for you and your family. Mental health benefits included.' },
  { icon: HiDesktopComputer, title: 'Remote Friendly', desc: 'Work from anywhere. $2,500 home office stipend and co-working space allowance.' },
  { icon: HiAcademicCap, title: 'Learning Budget', desc: '$3,000 annual budget for conferences, courses, and professional development.' },
  { icon: HiGlobe, title: 'Flexible PTO', desc: 'Unlimited PTO with a minimum 3-week policy. Plus company-wide shutdown weeks.' },
  { icon: HiShieldCheck, title: '401(k) Match', desc: '4% company match on 401(k) contributions from day one. Immediate vesting.' },
]

/* ------------------------------------------------------------------ */
/*  Careers Page                                                        */
/* ------------------------------------------------------------------ */
export default function CareersPage() {
  const [activeDept, setActiveDept] = useState('All')

  const filteredJobs = activeDept === 'All'
    ? jobs
    : jobs.filter((j) => j.department === activeDept)

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <PageNavigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[10%] left-[8%] w-96 h-96 rounded-full bg-primary/[0.07] blur-3xl pointer-events-none" />
        <div className="absolute bottom-[5%] right-[5%] w-80 h-80 rounded-full bg-violet-500/[0.05] blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <HiBriefcase className="w-3.5 h-3.5 mr-1.5 inline-block" />
            We're Hiring
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Build the future of
            <br />
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">cloud intelligence.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join a team of passionate engineers, designers, and product thinkers solving one of the biggest challenges in cloud computing.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><HiUserGroup className="w-4 h-4" /> 40+ team members</span>
            <span className="w-px h-3 bg-white/[0.1]" />
            <span className="flex items-center gap-1.5"><HiGlobe className="w-4 h-4" /> Remote friendly</span>
            <span className="w-px h-3 bg-white/[0.1]" />
            <span className="flex items-center gap-1.5"><HiLocationMarker className="w-4 h-4" /> SF HQ</span>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              Benefits
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Why CloudSight</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              We take care of our team so they can do their best work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk) => (
              <div key={perk.title} className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 group hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <perk.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">{perk.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.015] to-background/0 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              Open Roles
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Open Positions</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {jobs.length} open roles across {departments.length - 1} departments
            </p>
          </div>

          {/* Department Filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveDept(dept)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeDept === dept
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-secondary/50 text-muted-foreground border border-white/[0.06] hover:border-primary/20 hover:text-foreground'
                  }`}
              >
                {dept}
                {dept !== 'All' && (
                  <span className="ml-1.5 text-xs opacity-60">
                    ({jobs.filter((j) => j.department === dept).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.title}
                className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{job.title}</h3>
                      <Badge className="bg-secondary/60 text-muted-foreground border-white/[0.06] text-xs rounded-full px-2.5 py-0.5">
                        {job.department}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{job.desc}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground/70">
                      <span className="flex items-center gap-1">
                        <HiLocationMarker className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiBriefcase className="w-3.5 h-3.5" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiCurrencyDollar className="w-3.5 h-3.5" />
                        {job.salary}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-6 text-sm font-medium hover:opacity-90 transition-opacity shadow-md shadow-primary/20">
                      Apply Now
                      <HiArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No open positions in this department right now.</p>
            </div>
          )}
        </div>
      </section>

      {/* Don't see your role? */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-primary/15 to-blue-400/10 border border-primary/30 rounded-3xl p-10 text-center">
            <HiHeart className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Don't see your role?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
              We are always looking for exceptional people. Send us your resume and tell us how you would contribute to CloudSight.
            </p>
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-8 py-6 text-base font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Get in Touch
                <HiArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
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
