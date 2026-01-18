import { useState } from 'react'
import { toast } from 'sonner'
import { Code2, Save, Download, Play, Info, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

export function Editor() {
  const [code, setCode] = useState('-- Roblox Web Editor v1.0\n-- Fast, lightweight, and local.\n\nlocal Players = game:GetService("Players")\n\nPlayers.PlayerAdded:Connect(function(player)\n    print("Welcome " .. player.Name)\nend)')

  const handleSave = () => {
    toast.success('Script saved to local storage.')
  }

  const handleRun = () => {
    toast.info('Simulating script execution...')
    setTimeout(() => {
      toast.success('Execution completed with 0 errors.')
    }, 1500)
  }

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Code2 size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Web Editor</h1>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> main.lua
              </span>
              <Badge variant="outline" className="text-[10px] h-4 py-0 border-primary/20 text-primary uppercase font-bold tracking-wider">
                Unsaved Changes
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSave}>
            <Save size={14} className="mr-2" /> Save
          </Button>
          <Button variant="outline" size="sm">
            <Download size={14} className="mr-2" /> Export
          </Button>
          <Button size="sm" onClick={handleRun} className="bg-green-600 hover:bg-green-700 text-white">
            <Play size={14} className="mr-2" fill="currentColor" /> Run Simulation
          </Button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
        <div className="flex-1 relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/10 to-transparent rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <Card className="h-full border-border/40 bg-card/50 overflow-hidden flex flex-col">
            <div className="h-10 border-b border-border/40 bg-accent/30 flex items-center px-4 justify-between">
               <div className="flex gap-4">
                 <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-1">
                   <Info size={10} /> UTF-8
                 </span>
                 <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-1">
                   LUA 5.1
                 </span>
               </div>
               <div className="flex items-center gap-2">
                 <Search size={12} className="text-muted-foreground" />
                 <span className="text-[10px] font-mono text-muted-foreground">Line 1, Col 1</span>
               </div>
            </div>
            <Textarea 
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 font-mono text-sm p-6 bg-black/40 border-none focus-visible:ring-0 resize-none leading-relaxed"
            />
          </Card>
        </div>

        <div className="w-80 hidden xl:flex flex-col gap-4">
          <Card className="border-border/40 bg-card/50">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Console Output</h3>
              <div className="font-mono text-[11px] space-y-2 text-muted-foreground leading-tight h-48 overflow-y-auto">
                <div className="text-blue-400">[SYSTEM] Initialization successful.</div>
                <div className="text-green-400">[INFO] Ready for input.</div>
                <div className="opacity-50 tracking-tighter">_</div>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 border-border/40 bg-card/50">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Quick Reference</h3>
              <div className="space-y-3">
                {[
                  { name: 'GetService', desc: 'game:GetService("Name")' },
                  { name: 'WaitForChild', desc: 'obj:WaitForChild("Name")' },
                  { name: 'Connect', desc: 'event:Connect(function)' },
                  { name: 'Instance.new', desc: 'Instance.new("Class")' },
                ].map((ref) => (
                  <div key={ref.name} className="p-2 rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors cursor-pointer group">
                    <div className="text-[11px] font-bold text-foreground mb-0.5">{ref.name}</div>
                    <div className="text-[10px] font-mono text-muted-foreground group-hover:text-primary transition-colors">{ref.desc}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
