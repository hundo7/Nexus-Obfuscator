import React from 'react'
import { Zap, Shield, Code2, Library, ChevronRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LandingPageProps {
  onLogin: () => void
}

export function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#09090B] text-foreground font-sans overflow-x-hidden">
      {/* Aurora Background Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <nav className="relative z-10 h-20 flex items-center justify-between px-6 lg:px-12 border-b border-border/10 backdrop-blur-md bg-black/20">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <Zap size={24} className="text-primary" fill="currentColor" />
          <span>RobloxSuite</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#protection" className="hover:text-foreground transition-colors">Protection</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </div>
        <Button onClick={onLogin} className="rounded-full px-6">
          Sign In
        </Button>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Professional Roblox Toolset
          </div>
          
          <h1 className="text-5xl lg:text-8xl font-bold tracking-tight mb-8 max-w-5xl mx-auto leading-[0.9] lg:leading-[0.85] animate-slide-up">
            Protect and Elevate Your <span className="text-primary">Roblox</span> Experience.
          </h1>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            A comprehensive suite of tools for professional developers. 
            Advanced script protection, snippet management, and performance utilities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button size="lg" onClick={onLogin} className="w-full sm:w-auto text-base px-8 h-12 rounded-full shadow-[0_0_30px_-5px_hsl(var(--primary)/0.4)]">
              Get Started Now <ChevronRight className="ml-2" size={18} />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 h-12 rounded-full border-border/20 bg-white/5 backdrop-blur-sm">
              View Documentation
            </Button>
          </div>

          <div className="mt-20 relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 opacity-50" />
            <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-2 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070" 
                alt="Dashboard Preview" 
                className="rounded-xl w-full object-cover aspect-video opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="px-6 py-3 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-sm font-mono tracking-tighter">
                  v2.0 STABLE // 12.4ms LATENCY
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-border/10 bg-card/30 hover:bg-card/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Script Obfuscation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Military-grade protection for your Lua scripts. Protect your hard work from theft and unauthorized access.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl border border-border/10 bg-card/30 hover:bg-card/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Library size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Snippet Library</h3>
              <p className="text-muted-foreground leading-relaxed">
                Save and organize your most used code snippets. Access them anywhere and boost your development speed.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-border/10 bg-card/30 hover:bg-card/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Code2 size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Code Analyzer</h3>
              <p className="text-muted-foreground leading-relaxed">
                Real-time performance analysis and security scanning for your Roblox scripts. Catch bugs before they happen.
              </p>
            </div>
          </div>
        </section>

        {/* Protection Proof */}
        <section id="protection" className="py-24 bg-primary/5">
          <div className="px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-8 tracking-tight leading-none">
                Zero Errors. <br/><span className="text-muted-foreground">Unbreakable Security.</span>
              </h2>
              <div className="space-y-6">
                {[
                  'Advanced bytecode virtualization',
                  'Dynamic anti-tampering logic',
                  'Custom LuaVM implementation',
                  'Optimized for Roblox execution limits'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary" size={20} />
                    <span className="text-lg text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full" />
              <div className="relative rounded-2xl border border-border/20 bg-black/60 p-6 font-mono text-sm overflow-hidden group">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                  <div className="w-3 h-3 rounded-full bg-green-500/40" />
                </div>
                <div className="text-primary mb-2">// Initializing Protection Suite...</div>
                <div className="text-green-400 mb-1">[SUCCESS] Bytecode Virtualizer Loaded</div>
                <div className="text-green-400 mb-1">[SUCCESS] Anti-Tamper Core Active</div>
                <div className="text-blue-400 mb-1">[INFO] Compiling Layer 1...</div>
                <div className="opacity-40 select-none">
                  {`local _0x12a = function(_0x4b1) 
  local _0x55d = 0
  while true do
    if _0x55d == 0 then
      print("Protected by RobloxSuite")
      _0x55d = 1
    end
  end
end`}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
