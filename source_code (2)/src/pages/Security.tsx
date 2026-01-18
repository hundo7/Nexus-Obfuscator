import { ShieldCheck, AlertCircle, ShieldAlert, ChevronRight, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function Security() {
  const securityChecklist = [
    { title: 'Server-side Validations', desc: 'Ensure all critical game logic is handled on the server, not the client.', status: 'secure' },
    { title: 'Remote Event Sanitization', desc: 'Validate all arguments passed to RemoteEvents to prevent exploiters from firing them with malicious data.', status: 'warning' },
    { title: 'DataStore Security', desc: 'Implement check-and-set patterns for DataStore updates to prevent data loss or manipulation.', status: 'secure' },
    { title: 'Anti-Tamper Logic', desc: 'Use client-side checks to detect if core local scripts have been modified or disabled.', status: 'danger' },
    { title: 'Module Script Obfuscation', desc: 'Keep your proprietary algorithms in ModuleScripts and obfuscate them.', status: 'secure' },
    { title: 'HTTP Service Proxy', desc: 'Use a secure proxy for any external API calls to avoid exposing private tokens.', status: 'secure' },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Security Hub</h1>
        <p className="text-muted-foreground">Comprehensive security assessment for your Roblox experiences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/40 bg-card/50">
            <CardHeader>
              <CardTitle>Security Checklist</CardTitle>
              <CardDescription>Follow these best practices to harden your game security.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityChecklist.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-accent/30 transition-all border border-transparent hover:border-border/20 group">
                    <div className="mt-1">
                      {item.status === 'secure' && <ShieldCheck className="text-green-500" size={20} />}
                      {item.status === 'warning' && <AlertCircle className="text-yellow-500" size={20} />}
                      {item.status === 'danger' && <ShieldAlert className="text-red-500" size={20} />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      Guide <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/40 bg-card/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Zap size={120} fill="currentColor" />
            </div>
            <CardHeader>
              <CardTitle>Protection Score</CardTitle>
              <CardDescription>Overall security health of your project.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-6">
                <div className="text-6xl font-black text-primary tracking-tighter mb-2">82<span className="text-2xl opacity-50">/100</span></div>
                <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-none px-4 py-1">
                  GOOD PROTECTION
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>Vulnerability Scan</span>
                  <span>82%</span>
                </div>
                <Progress value={82} className="h-1.5 bg-accent/50" />
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Your score is calculated based on active obfuscations, snippet usage, and security checklist completion.
              </p>
              <Button className="w-full font-bold">Improve Security Score</Button>
            </CardContent>
          </Card>

          <Card className="border-border/40 bg-card/50">
            <CardHeader>
              <CardTitle className="text-sm">Latest Threats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'New HTTP Proxy Exploit', date: 'Oct 24, 2023', severity: 'High' },
                { title: 'Character Physics Bypass', date: 'Oct 22, 2023', severity: 'Medium' },
              ].map((threat, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-accent/20">
                  <div>
                    <div className="text-[11px] font-bold mb-0.5">{threat.title}</div>
                    <div className="text-[10px] text-muted-foreground">{threat.date}</div>
                  </div>
                  <Badge variant="outline" className={cn(
                    "text-[9px] h-4 font-black uppercase",
                    threat.severity === 'High' ? "border-red-500/50 text-red-500" : "border-yellow-500/50 text-yellow-500"
                  )}>
                    {threat.severity}
                  </Badge>
                </div>
              ))}
              <Button variant="link" className="w-full text-xs text-muted-foreground">View Global Threat Map</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
