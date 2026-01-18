import { Link } from 'react-router-dom'
import { Shield, Library, Zap, Users, Activity, ArrowRight, Code2, Lock } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function DashboardOverview() {
  const { user } = useAuth()

  const stats = [
    { name: 'Active Protections', value: '12', icon: Shield, color: 'text-blue-500' },
    { name: 'Total Snippets', value: '48', icon: Library, color: 'text-purple-500' },
    { name: 'Security Score', value: '98%', icon: Zap, color: 'text-yellow-500' },
    { name: 'Team Members', value: '1', icon: Users, color: 'text-green-500' },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, {user?.displayName || 'Developer'}</h1>
        <p className="text-muted-foreground">Monitor your scripts and security at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-border/40 bg-card/50 backdrop-blur-sm hover:border-border/80 transition-all shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-accent/50 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border/40 bg-card/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest changes to your scripts and snippets.</CardDescription>
              </div>
              <Activity className="text-muted-foreground" size={20} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { action: 'Obfuscated script', target: 'MainModule.lua', time: '2 hours ago', type: 'protection' },
                { action: 'Added snippet', target: 'RaycastUtil.lua', time: '5 hours ago', type: 'snippet' },
                { action: 'Updated protection', target: 'AntiCheatCore', time: '1 day ago', type: 'protection' },
                { action: 'Saved template', target: 'UIFramework', time: '2 days ago', type: 'snippet' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      item.type === 'protection' ? "bg-blue-500" : "bg-purple-500"
                    )} />
                    <div>
                      <p className="text-sm font-medium">{item.action}: <span className="text-muted-foreground">{item.target}</span></p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8">Details</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/40 bg-card/50 flex flex-col">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks you might want to perform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 flex-1">
            <Link to="/obfuscator" className="block">
              <Button className="w-full justify-between group" variant="secondary">
                <span className="flex items-center gap-2"><Shield size={16} /> Protect New Script</span>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Button>
            </Link>
            <Link to="/snippets" className="block">
              <Button className="w-full justify-between group" variant="secondary">
                <span className="flex items-center gap-2"><Library size={16} /> Browse Snippets</span>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Button>
            </Link>
            <Link to="/editor" className="block">
              <Button className="w-full justify-between group" variant="secondary">
                <span className="flex items-center gap-2"><Code2 size={16} /> Open Web Editor</span>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Button>
            </Link>
            <div className="pt-6 mt-6 border-t border-border/50">
              <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-2">
                  <Lock size={14} /> Security Alert
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  A new vulnerability has been detected in common DataStore implementations. Check the Security Hub for details.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
