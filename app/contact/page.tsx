'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  HiOutlineCloud,
  HiArrowRight,
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiClock,
  HiChat,
  HiCheck,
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
/*  Contact Page                                                        */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', company: '', subject: '', message: '' })
    }, 4000)
  }

  const contactInfo = [
    { icon: HiMail, label: 'Email', value: 'hello@cloudsight.io', desc: 'We reply within 24 hours' },
    { icon: HiPhone, label: 'Phone', value: '+1 (415) 555-0192', desc: 'Mon-Fri, 9am-6pm PST' },
    { icon: HiLocationMarker, label: 'Office', value: '548 Market St, Suite 400', desc: 'San Francisco, CA 94104' },
    { icon: HiClock, label: 'Support Hours', value: '24/7 for Enterprise', desc: 'Business hours for all plans' },
  ]

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, hsl(270,50%,5%) 0%, hsl(265,45%,7%) 25%, hsl(275,40%,8%) 50%, hsl(270,45%,6%) 75%, hsl(265,50%,5%) 100%)' }}>
      <PageNavigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[15%] right-[10%] w-80 h-80 rounded-full bg-primary/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-[5%] w-96 h-96 rounded-full bg-violet-500/[0.04] blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <HiChat className="w-3.5 h-3.5 mr-1.5 inline-block" />
            Get in Touch
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight">
            Let's talk about your
            <br />
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">cloud costs.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you have a question about features, pricing, or need a custom demo, our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info) => (
            <div key={info.label} className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-primary/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{info.label}</h3>
              <p className="text-sm text-foreground/80">{info.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{info.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground mb-8">Fill out the form below and we will get back to you within 24 hours.</p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mx-auto mb-4">
                    <HiCheck className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent</h3>
                  <p className="text-sm text-muted-foreground">Thank you for reaching out. We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">Full Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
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
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="jane@company.com"
                        className="bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">Company</label>
                      <Input
                        value={formData.company}
                        onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Acme Corp"
                        className="bg-secondary/60 border-white/[0.08] rounded-xl text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                        className="w-full h-10 px-3 bg-secondary/60 border border-white/[0.08] rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        required
                      >
                        <option value="" className="bg-card text-muted-foreground">Select a topic</option>
                        <option value="demo" className="bg-card">Request a Demo</option>
                        <option value="sales" className="bg-card">Sales Inquiry</option>
                        <option value="support" className="bg-card">Technical Support</option>
                        <option value="partnership" className="bg-card">Partnership</option>
                        <option value="other" className="bg-card">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell us how we can help..."
                      rows={5}
                      className="w-full px-3 py-2.5 bg-secondary/60 border border-white/[0.08] rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-blue-400 text-primary-foreground rounded-xl py-5 text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                  >
                    Send Message
                    <HiArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Office */}
            <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">San Francisco HQ</h3>
              <div className="bg-gradient-to-br from-primary/10 to-blue-400/5 border border-primary/20 rounded-xl h-40 flex items-center justify-center mb-4">
                <HiLocationMarker className="w-10 h-10 text-primary/40" />
              </div>
              <p className="text-sm text-foreground/80">548 Market Street, Suite 400</p>
              <p className="text-sm text-muted-foreground">San Francisco, CA 94104</p>
              <p className="text-xs text-muted-foreground mt-2">Near Montgomery BART Station</p>
            </div>

            {/* Quick Links */}
            <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
              <div className="space-y-3">
                {[
                  { label: 'Read the Docs', href: '/docs', desc: 'Technical documentation & API reference' },
                  { label: 'View Pricing', href: '/#pricing', desc: 'Plans starting at $0/month' },
                  { label: 'Join Our Team', href: '/careers', desc: 'See open positions' },
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block bg-secondary/40 border border-white/[0.06] rounded-xl p-3 hover:border-primary/20 transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{link.label}</p>
                        <p className="text-xs text-muted-foreground">{link.desc}</p>
                      </div>
                      <HiArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-card/65 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Follow Us</h3>
              <div className="flex gap-3">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/60 border border-white/[0.06] text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200 text-sm">
                  <FaTwitter className="w-4 h-4" /> Twitter
                </a>
                <a href="#" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/60 border border-white/[0.06] text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200 text-sm">
                  <FaLinkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="#" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/60 border border-white/[0.06] text-muted-foreground hover:text-foreground hover:border-primary/20 transition-all duration-200 text-sm">
                  <FaGithub className="w-4 h-4" /> GitHub
                </a>
              </div>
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
