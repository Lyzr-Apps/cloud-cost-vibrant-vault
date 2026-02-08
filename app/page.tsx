'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { generateUUID } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiShieldCheck,
  HiRefresh,
  HiChartBar,
  HiEye,
  HiTrendingUp,
  HiExclamationCircle,
  HiBell,
  HiLightningBolt,
  HiUserGroup,
  HiCheck,
  HiStar,
  HiChat,
  HiX,
  HiMenu,
} from 'react-icons/hi'
import { FaTwitter, FaLinkedin, FaGithub, FaAws } from 'react-icons/fa'

const AGENT_ID = '6988eb331f4ba39f94846ebf'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const links = [
    { label: 'Features', id: 'features' },
    { label: 'Architecture', id: 'architecture' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Testimonials', id: 'testimonials' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-card/80 backdrop-blur-[24px] border-b border-white/[0.08] shadow-lg' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
            <HiOutlineCloud className="w-8 h-8 text-primary" />
            <span className="text-xl font-semibold text-foreground">CloudSight</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo('pricing')}
              className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-6 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Try Free
            </Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-[24px] border-b border-white/[0.08] px-4 pb-4">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="block w-full text-left py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </button>
          ))}
          <Button
            onClick={() => scrollTo('pricing')}
            className="w-full mt-2 bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full text-sm font-medium"
          >
            Try Free
          </Button>
        </div>
      )}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes heroGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.1); }
          66% { transform: translate(20px, -30px) scale(0.9); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(25px, -35px); }
        }
        .hero-bg {
          background: linear-gradient(145deg, hsl(225,50%,8%) 0%, hsl(240,45%,10%) 35%, hsl(260,40%,12%) 65%, hsl(225,45%,8%) 100%);
          background-size: 300% 300%;
          animation: heroGradient 15s ease infinite;
        }
        .particle-1 { animation: float1 8s ease-in-out infinite; }
        .particle-2 { animation: float2 10s ease-in-out infinite; }
        .particle-3 { animation: float3 12s ease-in-out infinite; }
      ` }} />

      <div className="hero-bg absolute inset-0" />

      {/* Floating particles */}
      <div className="particle-1 absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-primary/[0.06] blur-3xl" />
      <div className="particle-2 absolute top-[60%] right-[10%] w-96 h-96 rounded-full bg-accent/[0.05] blur-3xl" />
      <div className="particle-3 absolute top-[30%] right-[30%] w-48 h-48 rounded-full bg-blue-400/[0.04] blur-2xl" />
      <div className="particle-1 absolute bottom-[20%] left-[25%] w-64 h-64 rounded-full bg-purple-500/[0.04] blur-3xl" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
          AWS Cost Intelligence Platform
        </Badge>
        <h1 className="text-5xl md:text-7xl font-semibold text-foreground leading-tight tracking-tight">
          Real-time AWS
          <br />
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            Cost Intelligence.
          </span>
        </h1>
        <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
          Understand, forecast, and control your AWS spend -- without slowing anything down.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-8 py-6 text-base font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            Try Free
            <HiArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-full px-8 py-6 text-base font-medium border-white/[0.15] text-foreground hover:bg-white/[0.05] backdrop-blur-sm"
          >
            See Demo
          </Button>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  How It Works                                                       */
/* ------------------------------------------------------------------ */
function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      icon: HiShieldCheck,
      title: 'Connect Your AWS Account',
      desc: 'Securely link your AWS account with read-only IAM permissions',
    },
    {
      num: '02',
      icon: HiRefresh,
      title: 'Automatic Analysis',
      desc: 'We fetch and analyze your usage data automatically in real-time',
    },
    {
      num: '03',
      icon: HiChartBar,
      title: 'Instant Insights',
      desc: 'Get instant cost insights, forecasts, and anomaly alerts',
    },
  ]

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-foreground">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Get started in three simple steps. No complex setup required.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 group hover:border-primary/30 transition-all duration-300"
            >
              <span className="absolute top-6 right-6 text-6xl font-bold text-white/[0.04] select-none">
                {step.num}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Key Features                                                       */
/* ------------------------------------------------------------------ */
function FeaturesSection() {
  const features = [
    {
      icon: HiEye,
      title: 'Real-time Cost Monitoring',
      desc: 'Live dashboards tracking every dollar across all AWS services',
    },
    {
      icon: HiTrendingUp,
      title: 'Smart ML Forecasting',
      desc: 'Machine learning models that predict your future AWS spending',
    },
    {
      icon: HiExclamationCircle,
      title: 'Anomaly Detection',
      desc: 'Instant alerts when spending patterns deviate from normal',
    },
    {
      icon: HiBell,
      title: 'Budget Alerts',
      desc: 'Automated notifications via Slack and email when budgets are at risk',
    },
    {
      icon: HiLightningBolt,
      title: 'Zero Latency',
      desc: 'Async middleware architecture with zero impact on production',
    },
    {
      icon: HiUserGroup,
      title: 'Multi-Account Support',
      desc: 'Unified cost view across all your AWS accounts and regions',
    },
  ]

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-foreground">Key Features</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Everything you need to understand and optimize your cloud costs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Architecture Visual                                                */
/* ------------------------------------------------------------------ */
function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-foreground">Architecture</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Built as asynchronous middleware for zero-impact cost analysis.
          </p>
        </div>

        <div className="relative bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4">
            {/* AWS APIs */}
            <div className="bg-secondary/80 border border-white/[0.1] rounded-2xl p-6 text-center min-w-[180px]">
              <FaAws className="w-10 h-10 text-yellow-400 mx-auto mb-3" />
              <h4 className="text-base font-semibold text-foreground">AWS APIs</h4>
              <p className="text-xs text-muted-foreground mt-1">Cost Explorer, CloudWatch, Organizations</p>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-1">
              <div className="hidden md:block w-12 h-px bg-gradient-to-r from-muted-foreground/30 to-primary/60" />
              <HiArrowRight className="w-6 h-6 text-primary hidden md:block" />
              <div className="md:hidden h-8 w-px bg-gradient-to-b from-muted-foreground/30 to-primary/60 mx-auto" />
            </div>

            {/* CloudSight */}
            <div className="relative bg-gradient-to-br from-primary/20 to-blue-400/10 border-2 border-primary/40 rounded-2xl p-8 text-center min-w-[220px] shadow-lg shadow-primary/10">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs rounded-full px-3">
                Zero Latency
              </Badge>
              <HiOutlineCloud className="w-12 h-12 text-primary mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-foreground">CloudSight</h4>
              <p className="text-xs text-muted-foreground mt-1">Async Middleware Engine</p>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-1">
              <div className="hidden md:block w-12 h-px bg-gradient-to-r from-primary/60 to-accent/60" />
              <HiArrowRight className="w-6 h-6 text-accent hidden md:block" />
              <div className="md:hidden h-8 w-px bg-gradient-to-b from-primary/60 to-accent/60 mx-auto" />
            </div>

            {/* Dashboards */}
            <div className="bg-secondary/80 border border-white/[0.1] rounded-2xl p-6 text-center min-w-[180px]">
              <HiChartBar className="w-10 h-10 text-accent mx-auto mb-3" />
              <h4 className="text-base font-semibold text-foreground">Dashboards</h4>
              <p className="text-xs text-muted-foreground mt-1">Insights, Forecasts, Alerts</p>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto">
            CloudSight operates as asynchronous middleware, analyzing cost data without impacting your production workloads.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */
function PricingSection() {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      period: '/mo',
      desc: 'Get started with basic monitoring',
      features: [
        'Basic monitoring',
        '1 AWS account',
        '7-day data retention',
        'Community support',
      ],
      cta: 'Get Started',
      featured: false,
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/mo',
      desc: 'Advanced analytics for growing teams',
      features: [
        'Advanced analytics',
        '10 AWS accounts',
        '90-day retention',
        'ML forecasting',
        'Anomaly detection',
        'Priority support',
      ],
      cta: 'Start Free Trial',
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'For large-scale cloud operations',
      features: [
        'Unlimited accounts',
        'Unlimited retention',
        'SSO & SAML',
        'Dedicated support',
        'Custom integrations',
      ],
      cta: 'Contact Sales',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-foreground">Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">Pay-as-you-grow</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative bg-card/65 backdrop-blur-[24px] rounded-2xl p-8 flex flex-col transition-all duration-300 ${tier.featured ? 'border-2 border-accent/50 shadow-lg shadow-accent/10 scale-[1.02]' : 'border border-white/[0.08] hover:border-primary/30'}`}
            >
              {tier.featured && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground rounded-full px-4 py-1 text-xs font-medium">
                  Most Popular
                </Badge>
              )}
              <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold text-foreground">{tier.price}</span>
                {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{tier.desc}</p>
              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-foreground/80">
                    <HiCheck className="w-5 h-5 text-accent flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <Button
                className={`mt-8 rounded-full py-5 font-medium ${tier.featured ? 'bg-gradient-to-r from-accent to-emerald-400 text-accent-foreground hover:opacity-90' : 'bg-secondary text-foreground hover:bg-secondary/80 border border-white/[0.08]'}`}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */
function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        'CloudSight helped us reduce our AWS bill by 40% in the first quarter. The anomaly detection alone has saved us thousands.',
      name: 'Sarah Chen',
      role: 'VP of Engineering',
      company: 'TechScale',
    },
    {
      quote:
        'Finally, a cost tool that doesn\'t slow down our infrastructure. The zero-latency architecture was the deciding factor for us.',
      name: 'Marcus Rivera',
      role: 'Lead DevOps',
      company: 'CloudNative Co.',
    },
    {
      quote:
        'The ML forecasting is incredibly accurate. We can now predict our AWS costs three months out with 95% confidence.',
      name: 'Emily Watson',
      role: 'Cloud Finance Director',
      company: 'DataFlow Inc.',
    },
  ]

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-foreground">Trusted by DevOps Teams</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            See what engineering leaders say about CloudSight.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <HiStar key={s} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
function FooterSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.06] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <HiOutlineCloud className="w-7 h-7 text-primary" />
              <span className="text-lg font-semibold text-foreground">CloudSight</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Real-time AWS cost intelligence. Understand, forecast, and control your cloud spend.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Features', id: 'features' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Architecture', id: 'architecture' },
                { label: 'Documentation', id: '' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => link.id && scrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Careers', 'Contact'].map((label) => (
                <li key={label}>
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] text-center">
          <p className="text-sm text-muted-foreground">
            2024 CloudSight. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/*  Chat Widget                                                        */
/* ------------------------------------------------------------------ */
function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm CloudSight's AI assistant. Ask me anything about our AWS cost intelligence platform.",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId] = useState(() => generateUUID())
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return

    const userMsg: ChatMessage = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const result = await callAIAgent(trimmed, AGENT_ID, { session_id: sessionId })

      let answer = ''
      if (result.success && result.response) {
        const resp = result.response
        if (resp.result?.data?.answer) {
          answer = resp.result.data.answer
        } else if (resp.result?.summary) {
          answer = resp.result.summary
        } else if (resp.message) {
          answer = resp.message
        } else if (typeof resp.result === 'string') {
          answer = resp.result
        } else {
          answer = 'I received your message but couldn\'t format the response properly.'
        }
      } else {
        answer = result.error || 'Sorry, something went wrong. Please try again.'
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: answer }])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }, [input, loading, sessionId])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Panel */}
      {open && (
        <div className="absolute bottom-16 right-0 w-[360px] sm:w-[400px] h-[500px] bg-card/95 backdrop-blur-[24px] border border-white/[0.12] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-secondary/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <HiOutlineCloud className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">CloudSight Support</p>
                <p className="text-xs text-accent">Online</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white/[0.08] flex items-center justify-center transition-colors"
            >
              <HiX className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-secondary/80 text-foreground rounded-bl-md'}`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-secondary/80 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-white/[0.08]">
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about CloudSight..."
                className="flex-1 bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/60 focus-visible:ring-primary/50"
                disabled={loading}
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                size="icon"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-10 w-10 flex-shrink-0"
              >
                <HiArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-blue-400 text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center hover:opacity-90 transition-all duration-200 hover:scale-105"
      >
        {open ? <HiX className="w-6 h-6" /> : <HiChat className="w-6 h-6" />}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Agent Status Card                                                  */
/* ------------------------------------------------------------------ */
function AgentStatusCard() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-5">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Powered By
        </h4>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">CloudSight AI Agent</p>
            <p className="text-xs text-muted-foreground truncate">
              ID: {AGENT_ID.slice(0, 8)}... -- Chat support & product Q&A
            </p>
          </div>
          <Badge variant="outline" className="text-accent border-accent/30 text-xs flex-shrink-0">
            Active
          </Badge>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Page Component                                                */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(145deg, hsl(225,50%,8%) 0%, hsl(240,45%,10%) 35%, hsl(260,40%,12%) 65%, hsl(225,45%,8%) 100%)' }}>
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <ArchitectureSection />
      <PricingSection />
      <TestimonialsSection />
      <AgentStatusCard />
      <FooterSection />
      <ChatWidget />
    </div>
  )
}
