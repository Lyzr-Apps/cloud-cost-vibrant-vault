'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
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
/*  Global CSS Animations                                              */
/* ------------------------------------------------------------------ */
function GlobalStyles() {
  return (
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
      @keyframes flowRight {
        0% { left: -8px; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { left: calc(100% + 8px); opacity: 0; }
      }
      @keyframes flowLeft {
        0% { right: -8px; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { right: calc(100% + 8px); opacity: 0; }
      }
      @keyframes fadeInUp {
        0% { opacity: 0; transform: translateY(24px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.15), 0 0 60px rgba(168, 85, 247, 0.05); }
        50% { box-shadow: 0 0 30px rgba(168, 85, 247, 0.35), 0 0 80px rgba(168, 85, 247, 0.1); }
      }
      @keyframes packetMove {
        0% { transform: translateX(0); opacity: 0; }
        5% { opacity: 1; }
        95% { opacity: 1; }
        100% { transform: translateX(100%); opacity: 0; }
      }
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
      @keyframes modalIn {
        0% { opacity: 0; transform: scale(0.95) translateY(10px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }
      @keyframes backdropIn {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      .hero-bg {
        background: linear-gradient(145deg, hsl(270,50%,6%) 0%, hsl(260,45%,8%) 25%, hsl(280,40%,10%) 50%, hsl(270,45%,7%) 75%, hsl(260,50%,6%) 100%);
        background-size: 400% 400%;
        animation: heroGradient 20s ease infinite;
      }
      .particle-1 { animation: float1 8s ease-in-out infinite; }
      .particle-2 { animation: float2 10s ease-in-out infinite; }
      .particle-3 { animation: float3 12s ease-in-out infinite; }
      .demo-packet {
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: radial-gradient(circle, hsl(270,95%,75%), hsl(270,95%,55%));
        box-shadow: 0 0 12px hsl(270,95%,65%), 0 0 24px rgba(168,85,247,0.3);
        animation: flowRight 2.5s linear infinite;
      }
      .demo-packet-reverse {
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(circle, hsl(200,90%,70%), hsl(200,90%,50%));
        box-shadow: 0 0 10px hsl(200,90%,60%), 0 0 20px rgba(96,165,250,0.3);
        animation: flowLeft 3s linear infinite;
      }
      .demo-step-1 { animation: fadeInUp 0.6s ease forwards; animation-delay: 0.3s; opacity: 0; }
      .demo-step-2 { animation: fadeInUp 0.6s ease forwards; animation-delay: 0.7s; opacity: 0; }
      .demo-step-3 { animation: fadeInUp 0.6s ease forwards; animation-delay: 1.1s; opacity: 0; }
      .pulse-glow { animation: pulseGlow 3s ease-in-out infinite; }
      .modal-enter { animation: modalIn 0.3s ease forwards; }
      .backdrop-enter { animation: backdropIn 0.2s ease forwards; }
      .glass-card {
        background: rgba(255,255,255,0.03);
        backdrop-filter: blur(24px);
        -webkit-backdrop-filter: blur(24px);
        border: 1px solid rgba(255,255,255,0.08);
      }
      .glass-card-hover:hover {
        border-color: rgba(168,85,247,0.3);
        box-shadow: 0 8px 32px rgba(168,85,247,0.08);
      }
      .gradient-text {
        background: linear-gradient(135deg, hsl(270,95%,65%), hsl(220,90%,65%));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .shimmer-line {
        position: relative;
        overflow: hidden;
      }
      .shimmer-line::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, transparent, rgba(168,85,247,0.15), transparent);
        background-size: 200% 100%;
        animation: shimmer 3s linear infinite;
      }
    ` }} />
  )
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */
function Navigation({ onTryFree }: { onTryFree: () => void }) {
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-card/80 backdrop-blur-[24px] border-b border-white/[0.08] shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors duration-300">
              <HiOutlineCloud className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">CloudSight</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </button>
            ))}
            <Button
              onClick={onTryFree}
              className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-6 text-sm font-medium hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
            >
              Try Free
            </Button>
          </div>

          <button className="md:hidden text-foreground p-2 rounded-lg hover:bg-white/[0.05] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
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
            onClick={() => { setMobileOpen(false); onTryFree(); }}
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
/*  Registration Modal                                                 */
/* ------------------------------------------------------------------ */
function RegistrationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState({ name: '', email: '', company: '' })
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', company: '' })
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-enter" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-md modal-enter" onClick={(e) => e.stopPropagation()}>
        <div className="bg-card/90 backdrop-blur-[24px] border border-white/[0.12] rounded-2xl p-8 shadow-2xl shadow-primary/10">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-white/[0.08] flex items-center justify-center transition-colors">
            <HiX className="w-5 h-5 text-muted-foreground" />
          </button>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mx-auto mb-4">
                <HiCheck className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Thank you!</h3>
              <p className="text-sm text-muted-foreground">Your free trial is being set up. We will be in touch shortly.</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-4">
                  <HiOutlineCloud className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">Start Your Free Trial</h3>
                <p className="text-sm text-muted-foreground">No credit card required. Get started in minutes.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Full Name</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Jane Doe"
                    className="bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Work Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="jane@company.com"
                    className="bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Company</label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Acme Corp"
                    className="bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-xl py-5 text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 mt-2">
                  Start Free Trial
                  <HiArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>

              <p className="text-center text-xs text-muted-foreground/60 mt-4">
                By signing up, you agree to our Terms of Service and Privacy Policy.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated Architecture Demo Modal                                   */
/* ------------------------------------------------------------------ */
function DemoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-enter" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <div className="relative w-full max-w-4xl modal-enter" onClick={(e) => e.stopPropagation()}>
        <div className="bg-card/90 backdrop-blur-[24px] border border-white/[0.12] rounded-2xl p-6 md:p-10 shadow-2xl shadow-primary/10">
          <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full hover:bg-white/[0.08] flex items-center justify-center transition-colors">
            <HiX className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="text-center mb-8">
            <Badge className="mb-3 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
              Live Architecture
            </Badge>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">How CloudSight Works</h3>
            <p className="text-sm text-muted-foreground mt-2">Real-time data flow visualization</p>
          </div>

          {/* Architecture Wire Diagram */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-0 md:gap-0 mb-10">
            {/* Left - Your App */}
            <div className="flex-shrink-0 w-[160px]">
              <div className="bg-secondary/80 border border-white/[0.12] rounded-2xl p-5 text-center hover:border-blue-400/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-blue-400/15 flex items-center justify-center mx-auto mb-3">
                  <HiUserGroup className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="text-sm font-semibold text-foreground">Your App</h4>
                <p className="text-xs text-muted-foreground mt-1">API Requests</p>
              </div>
            </div>

            {/* Left Connection Wire */}
            <div className="hidden md:block relative w-[80px] h-[3px]">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/40 to-primary/40 rounded-full" />
              <div className="shimmer-line absolute inset-0 rounded-full" />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '0s' }} />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '0.8s' }} />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '1.6s' }} />
            </div>
            {/* Mobile vertical connector */}
            <div className="md:hidden relative h-[40px] w-[3px] my-1">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-400/40 to-primary/40 rounded-full" />
            </div>

            {/* Center - CloudSight */}
            <div className="flex-shrink-0 w-[200px]">
              <div className="pulse-glow relative bg-gradient-to-br from-primary/20 to-blue-400/10 border-2 border-primary/40 rounded-2xl p-6 text-center">
                <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-[10px] rounded-full px-2.5 py-0.5 font-medium whitespace-nowrap">
                  Zero Latency
                </Badge>
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-3">
                  <HiOutlineCloud className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-base font-bold text-foreground">CloudSight</h4>
                <p className="text-xs text-muted-foreground mt-1">Middleware Engine</p>
              </div>
            </div>

            {/* Right Connection Wire */}
            <div className="hidden md:block relative w-[80px] h-[3px]">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-yellow-400/40 rounded-full" />
              <div className="shimmer-line absolute inset-0 rounded-full" />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '0.3s' }} />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '1.1s' }} />
              <div className="demo-packet" style={{ top: '-3px', animationDelay: '1.9s' }} />
            </div>
            {/* Mobile vertical connector */}
            <div className="md:hidden relative h-[40px] w-[3px] my-1">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-yellow-400/40 rounded-full" />
            </div>

            {/* Right - AWS Services */}
            <div className="flex-shrink-0 w-[160px]">
              <div className="bg-secondary/80 border border-white/[0.12] rounded-2xl p-5 text-center hover:border-yellow-400/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/15 flex items-center justify-center mx-auto mb-3">
                  <FaAws className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-sm font-semibold text-foreground">AWS Services</h4>
                <p className="text-xs text-muted-foreground mt-1">Cloud Resources</p>
              </div>
            </div>
          </div>

          {/* Animated Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="demo-step-1 flex items-center gap-3 bg-secondary/50 border border-white/[0.06] rounded-xl p-4">
              <div className="w-10 h-10 rounded-xl bg-blue-400/15 flex items-center justify-center flex-shrink-0">
                <HiEye className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Intercepts API Calls</p>
                <p className="text-xs text-muted-foreground">Transparent proxy layer</p>
              </div>
            </div>
            <div className="demo-step-2 flex items-center gap-3 bg-secondary/50 border border-white/[0.06] rounded-xl p-4">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
                <HiChartBar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Calculates Real-time Costs</p>
                <p className="text-xs text-muted-foreground">Per-request cost attribution</p>
              </div>
            </div>
            <div className="demo-step-3 flex items-center gap-3 bg-secondary/50 border border-white/[0.06] rounded-xl p-4">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center flex-shrink-0">
                <HiLightningBolt className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Zero Latency Impact</p>
                <p className="text-xs text-muted-foreground">Async processing pipeline</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero Section                                                       */
/* ------------------------------------------------------------------ */
function HeroSection({ onTryFree, onSeeDemo }: { onTryFree: () => void; onSeeDemo: () => void }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="hero-bg absolute inset-0" />

      {/* Floating particles */}
      <div className="particle-1 absolute top-[12%] left-[8%] w-80 h-80 rounded-full bg-primary/[0.07] blur-3xl pointer-events-none" />
      <div className="particle-2 absolute top-[55%] right-[8%] w-96 h-96 rounded-full bg-violet-500/[0.06] blur-3xl pointer-events-none" />
      <div className="particle-3 absolute top-[25%] right-[25%] w-56 h-56 rounded-full bg-blue-400/[0.05] blur-3xl pointer-events-none" />
      <div className="particle-1 absolute bottom-[15%] left-[20%] w-72 h-72 rounded-full bg-purple-600/[0.05] blur-3xl pointer-events-none" />
      <div className="particle-2 absolute top-[70%] left-[50%] w-48 h-48 rounded-full bg-indigo-500/[0.04] blur-3xl pointer-events-none" />

      {/* Radial overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80 pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
          <HiOutlineCloud className="w-3.5 h-3.5 mr-1.5 inline-block" />
          AWS Cost Intelligence Platform
        </Badge>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.05] tracking-tight">
          Real-time AWS
          <br />
          <span className="gradient-text">Cost Intelligence.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Understand, forecast, and control your AWS spend with zero-latency middleware that never slows your infrastructure.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={onTryFree}
            className="bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-8 py-6 text-base font-medium hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          >
            Try Free
            <HiArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            onClick={onSeeDemo}
            className="rounded-full px-8 py-6 text-base font-medium border-white/[0.15] text-foreground hover:bg-white/[0.05] backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
          >
            <HiEye className="mr-2 w-5 h-5" />
            See Demo
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground/60">
          <div className="flex items-center gap-1.5">
            <HiShieldCheck className="w-4 h-4" />
            <span>SOC2 Compliant</span>
          </div>
          <div className="w-px h-3 bg-white/[0.08]" />
          <div className="flex items-center gap-1.5">
            <HiLightningBolt className="w-4 h-4" />
            <span>Zero Latency</span>
          </div>
          <div className="w-px h-3 bg-white/[0.08]" />
          <div className="flex items-center gap-1.5">
            <HiUserGroup className="w-4 h-4" />
            <span>Trusted by 500+ Teams</span>
          </div>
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
      desc: 'Securely link your AWS account with read-only IAM permissions. Setup takes under 5 minutes.',
    },
    {
      num: '02',
      icon: HiRefresh,
      title: 'Automatic Analysis',
      desc: 'CloudSight continuously monitors and analyzes your usage data in real-time, automatically.',
    },
    {
      num: '03',
      icon: HiChartBar,
      title: 'Instant Insights',
      desc: 'Get actionable cost insights, accurate forecasts, and instant anomaly alerts on day one.',
    },
  ]

  return (
    <section id="how-it-works" className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.02] to-background/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
            Getting Started
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Get started in three simple steps. No complex setup required.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              <span className="absolute top-6 right-6 text-7xl font-black text-white/[0.03] select-none tracking-tighter">
                {step.num}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors duration-300">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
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
      desc: 'Live dashboards tracking every dollar across all AWS services with sub-minute granularity.',
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
    },
    {
      icon: HiTrendingUp,
      title: 'Smart ML Forecasting',
      desc: 'Machine learning models that predict your future AWS spending with 95% accuracy.',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: HiExclamationCircle,
      title: 'Anomaly Detection',
      desc: 'Instant alerts when spending patterns deviate from established baselines.',
      color: 'text-red-400',
      bg: 'bg-red-400/10',
    },
    {
      icon: HiBell,
      title: 'Budget Alerts',
      desc: 'Automated notifications via Slack, PagerDuty, and email when budgets are at risk.',
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
    },
    {
      icon: HiLightningBolt,
      title: 'Zero Latency',
      desc: 'Async middleware architecture with absolutely zero impact on production performance.',
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      icon: HiUserGroup,
      title: 'Multi-Account Support',
      desc: 'Unified cost view across all your AWS accounts, regions, and organizational units.',
      color: 'text-violet-400',
      bg: 'bg-violet-400/10',
    },
  ]

  return (
    <section id="features" className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.015] to-background/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Key Features</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Everything you need to understand and optimize your cloud costs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 group hover:border-primary/30 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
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
/*  Architecture (Static)                                              */
/* ------------------------------------------------------------------ */
function ArchitectureSection() {
  return (
    <section id="architecture" className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.02] to-background/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
            System Design
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Architecture</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Built as asynchronous middleware for zero-impact cost analysis.
          </p>
        </div>

        <div className="relative bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4">
            {/* AWS APIs */}
            <div className="bg-secondary/80 border border-white/[0.1] rounded-2xl p-6 text-center min-w-[180px] hover:border-yellow-400/20 transition-all duration-300">
              <FaAws className="w-10 h-10 text-yellow-400 mx-auto mb-3" />
              <h4 className="text-base font-semibold text-foreground">AWS APIs</h4>
              <p className="text-xs text-muted-foreground mt-1">Cost Explorer, CloudWatch, Organizations</p>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-1">
              <div className="hidden md:block w-14 h-px bg-gradient-to-r from-yellow-400/30 to-primary/60" />
              <HiArrowRight className="w-5 h-5 text-primary hidden md:block" />
              <div className="md:hidden h-8 w-px bg-gradient-to-b from-yellow-400/30 to-primary/60 mx-auto" />
            </div>

            {/* CloudSight */}
            <div className="relative bg-gradient-to-br from-primary/20 to-blue-400/10 border-2 border-primary/40 rounded-2xl p-8 text-center min-w-[220px] shadow-lg shadow-primary/10">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs rounded-full px-3 whitespace-nowrap">
                Zero Latency
              </Badge>
              <HiOutlineCloud className="w-12 h-12 text-primary mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-foreground">CloudSight</h4>
              <p className="text-xs text-muted-foreground mt-1">Async Middleware Engine</p>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-1">
              <div className="hidden md:block w-14 h-px bg-gradient-to-r from-primary/60 to-accent/60" />
              <HiArrowRight className="w-5 h-5 text-accent hidden md:block" />
              <div className="md:hidden h-8 w-px bg-gradient-to-b from-primary/60 to-accent/60 mx-auto" />
            </div>

            {/* Dashboards */}
            <div className="bg-secondary/80 border border-white/[0.1] rounded-2xl p-6 text-center min-w-[180px] hover:border-accent/20 transition-all duration-300">
              <HiChartBar className="w-10 h-10 text-accent mx-auto mb-3" />
              <h4 className="text-base font-semibold text-foreground">Dashboards</h4>
              <p className="text-xs text-muted-foreground mt-1">Insights, Forecasts, Alerts</p>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto">
            CloudSight operates as asynchronous middleware, analyzing cost data without impacting your production workloads. All data is processed in parallel with zero added latency.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */
function PricingSection({ onTryFree }: { onTryFree: () => void }) {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      period: '/mo',
      desc: 'Get started with basic monitoring',
      features: [
        'Basic cost monitoring',
        '1 AWS account',
        '7-day data retention',
        'Community support',
        'Daily cost reports',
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
        'Advanced analytics & dashboards',
        '10 AWS accounts',
        '90-day data retention',
        'ML-powered forecasting',
        'Anomaly detection',
        'Priority email support',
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
        'Unlimited AWS accounts',
        'Unlimited data retention',
        'SSO & SAML integration',
        'Dedicated support engineer',
        'Custom integrations & API',
      ],
      cta: 'Contact Sales',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.02] to-background/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
            Simple Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Pay As You Grow</h2>
          <p className="mt-4 text-lg text-muted-foreground">Start free, scale when ready. No hidden fees.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative bg-card/65 backdrop-blur-[24px] rounded-2xl p-8 flex flex-col transition-all duration-300 ${tier.featured ? 'border-2 border-primary/50 shadow-xl shadow-primary/10 md:scale-[1.03]' : 'border border-white/[0.08] hover:border-primary/20'}`}
            >
              {tier.featured && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-full px-4 py-1 text-xs font-medium shadow-md shadow-primary/20 whitespace-nowrap">
                  Most Popular
                </Badge>
              )}
              <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground tracking-tight">{tier.price}</span>
                {tier.period && <span className="text-muted-foreground text-sm">{tier.period}</span>}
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
                onClick={onTryFree}
                className={`mt-8 rounded-full py-5 font-medium transition-all duration-300 ${tier.featured ? 'bg-gradient-to-r from-primary to-blue-400 text-primary-foreground hover:opacity-90 shadow-md shadow-primary/20' : 'bg-secondary text-foreground hover:bg-secondary/80 border border-white/[0.08]'}`}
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
      quote: 'CloudSight helped us reduce our AWS bill by 40% in the first quarter. The anomaly detection alone has saved us thousands of dollars.',
      name: 'Sarah Chen',
      role: 'VP of Engineering',
      company: 'TechScale',
    },
    {
      quote: 'Finally, a cost tool that does not slow down our infrastructure. The zero-latency architecture was the deciding factor for our team.',
      name: 'Marcus Rivera',
      role: 'Lead DevOps Engineer',
      company: 'CloudNative Co.',
    },
    {
      quote: 'The ML forecasting is incredibly accurate. We can now predict our AWS costs three months out with 95% confidence.',
      name: 'Emily Watson',
      role: 'Cloud Finance Director',
      company: 'DataFlow Inc.',
    },
  ]

  return (
    <section id="testimonials" className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-primary/[0.015] to-background/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-xs font-medium">
            Customer Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Trusted by DevOps Teams</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            See what engineering leaders say about CloudSight.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <HiStar key={s} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6 flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Agent Status Card                                                  */
/* ------------------------------------------------------------------ */
function AgentStatusCard() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
        <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Powered By
        </h4>
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
            <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-accent animate-ping opacity-75" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">CloudSight AI Agent</p>
            <p className="text-xs text-muted-foreground truncate">
              ID: {AGENT_ID.slice(0, 8)}... -- Chat support & product intelligence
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
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                <HiOutlineCloud className="w-5 h-5 text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground tracking-tight">CloudSight</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Real-time AWS cost intelligence. Understand, forecast, and control your cloud spend.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Features', action: 'scroll', id: 'features' },
                { label: 'Pricing', action: 'scroll', id: 'pricing' },
                { label: 'Architecture', action: 'scroll', id: 'architecture' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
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

          {/* Connect */}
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
          <p className="text-sm text-muted-foreground">
            2024 CloudSight. All rights reserved.
          </p>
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
/*  Chat Widget                                                        */
/* ------------------------------------------------------------------ */
function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hi! I'm CloudSight's AI assistant. Ask me anything about our AWS cost intelligence platform.",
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
          answer = 'I received your message but could not format the response properly.'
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
        <div className="absolute bottom-[72px] right-0 w-[360px] sm:w-[400px] h-[520px] bg-card/95 backdrop-blur-[24px] border border-white/[0.12] rounded-2xl shadow-2xl shadow-black/30 flex flex-col overflow-hidden modal-enter">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-secondary/40">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                  <HiOutlineCloud className="w-5 h-5 text-primary" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-card" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">CloudSight AI</p>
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
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-br-md shadow-md shadow-primary/15' : 'bg-secondary/80 text-foreground rounded-bl-md border border-white/[0.06]'}`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-secondary/80 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5 border border-white/[0.06]">
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-white/[0.08] bg-secondary/20">
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about CloudSight..."
                className="flex-1 bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                disabled={loading}
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                size="icon"
                className="bg-gradient-to-r from-primary to-blue-400 hover:opacity-90 text-primary-foreground rounded-xl h-10 w-10 flex-shrink-0 shadow-md shadow-primary/15 transition-all duration-200"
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
        className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-blue-400 text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center hover:opacity-90 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary/40"
      >
        {open ? <HiX className="w-6 h-6" /> : <HiChat className="w-6 h-6" />}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Page Component                                                */
/* ------------------------------------------------------------------ */
export default function Home() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false)
  const [demoModalOpen, setDemoModalOpen] = useState(false)

  const openRegistration = useCallback(() => setRegistrationModalOpen(true), [])
  const closeRegistration = useCallback(() => setRegistrationModalOpen(false), [])
  const openDemo = useCallback(() => setDemoModalOpen(true), [])
  const closeDemo = useCallback(() => setDemoModalOpen(false), [])

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <GlobalStyles />
      <Navigation onTryFree={openRegistration} />
      <HeroSection onTryFree={openRegistration} onSeeDemo={openDemo} />
      <HowItWorksSection />
      <FeaturesSection />
      <ArchitectureSection />
      <PricingSection onTryFree={openRegistration} />
      <TestimonialsSection />
      <AgentStatusCard />
      <FooterSection />
      <ChatWidget />
      <RegistrationModal isOpen={registrationModalOpen} onClose={closeRegistration} />
      <DemoModal isOpen={demoModalOpen} onClose={closeDemo} />
    </div>
  )
}
