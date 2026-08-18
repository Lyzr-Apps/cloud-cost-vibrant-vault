'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiClock,
  HiBookOpen,
  HiTrendingUp,
  HiLightningBolt,
  HiShieldCheck,
  HiChartBar,
  HiUserGroup,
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
/*  Blog Data                                                           */
/* ------------------------------------------------------------------ */
const categories = ['All', 'Engineering', 'Product', 'Cost Optimization', 'Case Studies', 'Company']

const posts = [
  {
    title: 'How We Built a Zero-Latency Cost Monitoring Middleware',
    excerpt: 'A deep dive into the async architecture behind CloudSight that enables real-time cost tracking without impacting your production workloads.',
    category: 'Engineering',
    date: 'Dec 15, 2024',
    readTime: '8 min read',
    icon: HiLightningBolt,
    featured: true,
  },
  {
    title: 'Reducing AWS Costs by 40%: A Step-by-Step Guide',
    excerpt: 'Learn the proven strategies that helped our customers cut their cloud spending dramatically without sacrificing performance.',
    category: 'Cost Optimization',
    date: 'Dec 8, 2024',
    readTime: '6 min read',
    icon: HiTrendingUp,
    featured: true,
  },
  {
    title: 'Introducing ML-Powered Cost Forecasting',
    excerpt: 'Our new machine learning engine predicts your AWS spend with 95% accuracy up to 90 days out. Here is how it works under the hood.',
    category: 'Product',
    date: 'Nov 28, 2024',
    readTime: '5 min read',
    icon: HiChartBar,
    featured: true,
  },
  {
    title: 'SOC2 Type II: Our Journey to Enterprise Security',
    excerpt: 'We are now SOC2 Type II certified. Here is what that means for our customers and the rigorous process we went through.',
    category: 'Company',
    date: 'Nov 15, 2024',
    readTime: '4 min read',
    icon: HiShieldCheck,
    featured: false,
  },
  {
    title: 'TechScale Case Study: $2.3M Annual Savings',
    excerpt: 'How TechScale used CloudSight to identify idle resources, rightsize instances, and negotiate better reserved instance pricing.',
    category: 'Case Studies',
    date: 'Nov 5, 2024',
    readTime: '7 min read',
    icon: HiUserGroup,
    featured: false,
  },
  {
    title: 'Understanding AWS Cost Allocation Tags: A Complete Guide',
    excerpt: 'Master AWS cost allocation tags to accurately attribute cloud costs to teams, projects, and environments.',
    category: 'Cost Optimization',
    date: 'Oct 22, 2024',
    readTime: '10 min read',
    icon: HiBookOpen,
    featured: false,
  },
  {
    title: 'Why Anomaly Detection Matters for Cloud Costs',
    excerpt: 'A $10,000 surprise on your AWS bill should never happen again. Learn how anomaly detection catches cost spikes before they hurt.',
    category: 'Product',
    date: 'Oct 10, 2024',
    readTime: '5 min read',
    icon: HiTrendingUp,
    featured: false,
  },
  {
    title: 'Building a Multi-Account AWS Cost Strategy',
    excerpt: 'Best practices for managing costs across dozens or hundreds of AWS accounts using organizational units and consolidated billing.',
    category: 'Cost Optimization',
    date: 'Sep 28, 2024',
    readTime: '9 min read',
    icon: HiChartBar,
    featured: false,
  },
  {
    title: 'CloudSight Series A: $18M to Transform Cloud Finance',
    excerpt: 'We raised our Series A from a16z to accelerate product development and expand into multi-cloud support.',
    category: 'Company',
    date: 'Sep 15, 2024',
    readTime: '3 min read',
    icon: HiOutlineCloud,
    featured: false,
  },
]

/* ------------------------------------------------------------------ */
/*  Blog Page                                                           */
/* ------------------------------------------------------------------ */
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPosts = activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory)

  const featuredPosts = posts.filter((p) => p.featured)

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <PageNavigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-80 h-80 rounded-full bg-primary/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-[5%] w-96 h-96 rounded-full bg-violet-500/[0.04] blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <HiBookOpen className="w-3.5 h-3.5 mr-1.5 inline-block" />
            Blog
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Insights & Updates
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Engineering deep dives, cost optimization strategies, and product updates from the CloudSight team.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold text-foreground mb-6">Featured</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <article
                key={post.title}
                className="group bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300 cursor-pointer"
              >
                {/* Gradient header */}
                <div className="h-40 bg-gradient-to-br from-primary/20 to-blue-400/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/40" />
                  <post.icon className="w-12 h-12 text-primary/60 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge className="bg-primary/10 text-primary border-primary/20 text-xs rounded-full px-2.5 py-0.5">
                      {post.category}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                    <span className="flex items-center gap-1">
                      <HiClock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-secondary/50 text-muted-foreground border border-white/[0.06] hover:border-primary/20 hover:text-foreground'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.title}
                className="group bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <post.icon className="w-5 h-5 text-primary" />
                  </div>
                  <Badge className="bg-secondary/60 text-muted-foreground border-white/[0.06] text-xs rounded-full px-2.5 py-0.5">
                    {post.category}
                  </Badge>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground/70 pt-4 border-t border-white/[0.06]">
                  <span className="flex items-center gap-1">
                    <HiClock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No posts found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-primary/15 to-blue-400/10 border border-primary/30 rounded-3xl p-10 text-center">
            <HiBookOpen className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Stay in the Loop</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
              Get the latest cloud cost optimization tips, product updates, and engineering insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 w-full px-4 py-3 rounded-xl bg-secondary/60 border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30"
              />
              <Button className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-xl px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity shadow-md shadow-primary/20 whitespace-nowrap">
                Subscribe
                <HiArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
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
