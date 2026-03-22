'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Shield, ArrowRight, Sparkles, TrendingUp, LayoutGrid, Lock, MessageSquare } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { AIOrb } from '../components/ui/AIOrb';

export default function LandingPage() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary selection:text-black antialiased overflow-x-hidden min-h-screen">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative pt-24 pb-12 px-6 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center space-y-8 z-10 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="mb-8 flex justify-center"
            >
              <AIOrb />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/40 border border-white/5 text-primary text-xs font-black tracking-widest uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
              v4.0 Obsidian Protocol Active
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-headline text-5xl md:text-8xl font-extrabold tracking-tight text-white leading-[0.95]"
            >
              Precision Intelligence <br/><span className="text-primary">Without Compromise</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="font-body text-xl text-tertiary max-w-2xl mx-auto leading-relaxed"
            >
              Harness the power of Obsidian Flux to synthesize complex market data from the <span className="text-white font-semibold">ET Ecosystem</span> into executable personal strategies.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <Link href="/chat">
                <button className="px-10 py-5 bg-primary text-black font-headline font-black rounded-lg shadow-[0_0_40px_rgba(0,200,5,0.3)] btn-elastic text-xl tracking-tight group flex items-center gap-2">
                  Start Your Journey 
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button className="px-10 py-5 glass-card text-white font-headline font-bold rounded-lg hover:bg-surface-container-high btn-elastic text-xl">
                View Demo
              </button>
            </motion.div>
          </div>

          {/* Interactive App Preview Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto mt-20 relative px-4"
          >
            <div className="relative rounded-2xl border border-white/10 bg-[#0b0e11] shadow-2xl shadow-black/50 overflow-hidden aspect-[16/9] md:aspect-[21/9] animate-float">
              <div className="absolute inset-0 flex">
                {/* Left Panel: Interactive Chat */}
                <div className="w-1/3 border-r border-white/5 flex flex-col p-6 bg-surface/50">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs font-bold text-primary tracking-widest uppercase">Obsidian Concierge</span>
                  </div>
                  <div className="space-y-6">
                    <div className="p-4 rounded-xl glass-card">
                      <p className="text-[10px] text-primary mb-2 opacity-70 font-black">OBSIDIAN FLUX</p>
                      <div className="text-sm text-white/80">
                        Analyzing Q3 portfolio delta via ET Markets...
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 w-3/4 ml-auto">
                      <div className="h-2 w-full bg-primary/40 rounded"></div>
                    </div>
                  </div>
                  <div className="mt-auto p-3 rounded-lg border border-white/10 bg-surface-container/30 flex justify-between items-center">
                    <span className="text-xs text-white/40">Analyzing ET Ecosystem data...</span>
                    <div className="w-4 h-4 bg-primary/40 rounded-full animate-pulse" />
                  </div>
                </div>
                {/* Right Panel */}
                <div className="flex-1 p-8">
                  <div className="flex justify-between items-center mb-12">
                    <div className="h-6 w-32 bg-white/5 rounded-full border border-white/5"></div>
                    <div className="flex gap-4">
                      <div className="h-2 w-12 bg-primary/20 rounded"></div>
                      <div className="h-2 w-12 bg-white/5 rounded"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8 h-full">
                    <div className="space-y-8">
                      <div className="h-40 rounded-xl glass-card p-6 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex justify-between mb-6">
                          <div className="h-4 w-24 bg-primary/30 rounded"></div>
                          <span className="text-primary text-xs font-bold">+12.4%</span>
                        </div>
                        <div className="flex items-end gap-1.5 h-20">
                          <div className="flex-1 bg-primary/20 h-1/2 rounded-t-sm"></div>
                          <div className="flex-1 bg-primary/20 h-3/4 rounded-t-sm"></div>
                          <div className="flex-1 bg-primary/40 h-1/2 rounded-t-sm"></div>
                          <div className="flex-1 bg-primary/60 h-5/6 rounded-t-sm"></div>
                          <div className="flex-1 bg-primary h-full rounded-t-sm shadow-[0_0_15px_rgba(0,200,5,0.4)]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-xl glass-card p-6">
                      <div className="h-4 w-40 bg-white/5 rounded mb-8"></div>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-2 w-2/3 bg-white/10 rounded"></div>
                            <div className="h-2 w-1/3 bg-white/5 rounded"></div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-surface-container border border-white/5"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-2 w-1/2 bg-white/10 rounded"></div>
                            <div className="h-2 w-1/4 bg-white/5 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Value Proposition */}
        <section className="py-32 px-8 max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-white mb-6">How Obsidian Flux Works</h2>
            <p className="text-tertiary text-lg max-w-2xl mx-auto">Our intelligence layer integrates seamlessly with the <span className="text-primary">ET Ecosystem</span> to provide unmatched clarity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6 group">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-500">
                <MessageSquare className="w-8 h-8" />
              </div>
                <h3 className="text-2xl font-headline font-extrabold text-white">Conversational Data</h3>
                <p className="text-tertiary leading-relaxed">Ask complex market questions in plain language. Receive institutional-grade synthesis powered by ET&apos;s proprietary databases.</p>
              </div>
            <div className="space-y-6 group">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-500">
                <LayoutGrid className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-extrabold text-white">Bespoke Strategies</h3>
              <p className="text-tertiary leading-relaxed">Our neural engine learns your risk DNA to curate a portfolio path that evolves with global shifts in the ET global feed.</p>
            </div>
            <div className="space-y-6 group">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-500">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-extrabold text-white">Obsidian Privacy</h3>
              <p className="text-tertiary leading-relaxed">Your financial intent is your own. We use zero-knowledge architecture to keep your data invisible to us and third parties.</p>
            </div>
          </div>
        </section>

        {/* Expanded Ecosystem Section */}
        <section className="py-40 px-8 bg-[#070a0f] border-y border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]"></div>
          </div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col items-center text-center mb-24">
              <span className="text-primary text-xs font-black tracking-[0.4em] uppercase mb-4">Foundation</span>
              <h2 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8">The ET Ecosystem</h2>
              <p className="text-tertiary max-w-2xl text-xl leading-relaxed">Obsidian Flux is the master intelligence layer that unifies the world-class financial instrumentation of The Economic Times into a single, cohesive experience.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Card 1 */}
              <div className="group relative rounded-3xl overflow-hidden glass-card p-12 border-white/10 hover:border-primary/50 transition-all duration-500">
                <div className="flex flex-col h-full space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Editorial Elite</span>
                      <h3 className="text-4xl font-headline font-extrabold text-white">ET Prime</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-tertiary leading-relaxed text-lg">Deep investigative logic for the strategic mind. Obsidian Flux processes Prime&apos;s long-form insights into immediate action items.</p>
                  <div className="pt-4 mt-auto">
                    <Link className="text-white text-sm font-bold flex items-center gap-2 group-hover:text-primary transition-colors" href="#">
                      Explore Integration <ArrowRight className="w-4 h-4 -rotate-45" />
                    </Link>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="group relative rounded-3xl overflow-hidden glass-card p-12 border-white/10 hover:border-primary/50 transition-all duration-500">
                <div className="flex flex-col h-full space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Core Engine</span>
                      <h3 className="text-4xl font-headline font-extrabold text-white">ET Markets</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-tertiary leading-relaxed text-lg">Real-time terminal data at retail accessibility. Flux ingests live market feeds to recalibrate your strategy in milliseconds.</p>
                  <div className="pt-4 mt-auto">
                    <Link className="text-white text-sm font-bold flex items-center gap-2 group-hover:text-primary transition-colors" href="#">
                      Explore Integration <ArrowRight className="w-4 h-4 -rotate-45" />
                    </Link>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="group relative rounded-3xl overflow-hidden glass-card p-12 border-white/10 hover:border-primary/50 transition-all duration-500">
                <div className="flex flex-col h-full space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Growth Suite</span>
                      <h3 className="text-4xl font-headline font-extrabold text-white">Wealth Tools</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-tertiary leading-relaxed text-lg">AI-driven rebalancing for generational legacy. Connect your portfolios for automated risk management via the Flux core.</p>
                  <div className="pt-4 mt-auto">
                    <Link className="text-white text-sm font-bold flex items-center gap-2 group-hover:text-primary transition-colors" href="#">
                      Explore Integration <ArrowRight className="w-4 h-4 -rotate-45" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-20 text-center">
              <button className="px-12 py-6 bg-primary text-black font-headline font-black rounded-xl shadow-[0_0_50px_rgba(0,200,5,0.4)] btn-elastic text-xl">
                Experience the Full Ecosystem
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-20 px-8 border-t border-white/5 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <span className="text-2xl font-extrabold text-white tracking-tighter">Obsidian Flux</span>
            <p className="text-base text-tertiary max-w-sm leading-relaxed">
              An obsidian-tier intelligence layer for modern investors. Powered by the global infrastructure of The Economic Times.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Ecosystem</h4>
            <div className="flex flex-col gap-4">
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Intelligence Layer</Link>
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Market Terminal</Link>
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Wealth Engine</Link>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Network</h4>
            <div className="flex flex-col gap-4">
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Security Docs</Link>
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Privacy Protocol</Link>
              <Link className="text-sm text-tertiary hover:text-primary transition-colors" href="#">Terms of Access</Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto pt-10 border-t border-white/5 gap-6">
          <p className="text-xs text-white/40 font-medium tracking-widest">© 2024 OBSIDIAN FLUX. POWERED BY THE ECONOMIC TIMES</p>
          <div className="flex gap-8">
            <TrendingUp className="w-5 h-5 text-white/40 hover:text-primary cursor-pointer transition-colors" />
            <Sparkles className="w-5 h-5 text-white/40 hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}
