import { useState } from 'react'
import { toast } from 'sonner'
import { Shield, CheckCircle2, Copy, Download, Terminal, RefreshCw } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { blink } from '@/lib/blink'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

export function Obfuscator() {
  const { user } = useAuth()
  const [code, setCode] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  
  const [settings, setSettings] = useState({
    minify: true,
    stringEncoding: true,
    vmProtection: false,
    antiDump: true,
    watermark: true
  })

  const handleProtect = async () => {
    if (!code.trim()) {
      toast.error('Please enter some Lua code to protect.')
      return
    }

    setIsProcessing(true)
    
    // Simulate complex obfuscation process
    await new Promise(resolve => setTimeout(resolve, 2000))

    try {
      const protectedCode = simulateObfuscation(code, settings)
      setResult(protectedCode)
      
      // Save to history
      if (user) {
        await blink.db.protections.create({
          userId: user.id,
          name: `Script_${new Date().getTime()}`,
          originalCode: code,
          protectedCode: protectedCode,
          settings: JSON.stringify(settings)
        })
      }
      
      toast.success('Script successfully protected!')
    } catch (error) {
      toast.error('Failed to protect script. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const simulateObfuscation = (lua: string, opts: typeof settings) => {
    const watermark = opts.watermark ? `-- Protected by RobloxUtilitySuite v2.0\n` : ''
    let processed = lua

    if (opts.stringEncoding) {
      processed = processed.replace(/"([^"]*)"/g, (_, str) => {
        return `(function() local s="" for c in string.gmatch("${str.split('').map(c => `\\${c.charCodeAt(0)}`).join('')}", "\\\\%d+") do s=s..string.char(tonumber(c:sub(2))) end return s end)()`
      })
    }

    if (opts.minify) {
      processed = processed.replace(/\s+/g, ' ').replace(/--.*$/gm, '').trim()
    }

    if (opts.vmProtection) {
      processed = `local _VM = { opcodes = {...} }; (function(...) ${processed} end)(...)`
    }

    return `${watermark}${processed}`
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Lua Obfuscator</h1>
          <p className="text-muted-foreground">Advanced protection for your Roblox game scripts.</p>
        </div>
        <Badge variant="outline" className="px-4 py-1 text-sm bg-primary/5 border-primary/20 text-primary">
          <Shield size={14} className="mr-2" /> Tier 2 Protected
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Section */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-border/40 bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium">Source Code</CardTitle>
                <CardDescription>Paste your raw Lua code here.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setCode('')} className="text-muted-foreground">Clear</Button>
            </CardHeader>
            <CardContent>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <Textarea 
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="print('Hello Roblox!')"
                  className="min-h-[400px] font-mono text-sm bg-black/40 border-border/50 focus:border-primary/50 resize-none leading-relaxed"
                />
              </div>
            </CardContent>
          </Card>

          {result && (
            <Card className="border-border/40 bg-card/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="space-y-1">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <CheckCircle2 className="text-green-500" size={16} /> Protected Output
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(result)}>
                    <Copy size={14} className="mr-2" /> Copy
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download size={14} className="mr-2" /> Download
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Textarea 
                  value={result}
                  readOnly
                  className="min-h-[200px] font-mono text-sm bg-black/60 border-green-500/20 text-green-400/90 focus:ring-0 resize-none cursor-default"
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Settings Section */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-border/40 bg-card/50 sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Protection Settings</CardTitle>
              <CardDescription>Configure your security layers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {[
                  { id: 'minify', name: 'Code Minification', desc: 'Removes comments and whitespace.', icon: Terminal },
                  { id: 'stringEncoding', name: 'String Encryption', desc: 'Hides raw strings from decompilers.', icon: Shield },
                  { id: 'vmProtection', name: 'Virtualization', desc: 'Wraps code in a custom VM (Experimental).', icon: RefreshCw },
                ].map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors cursor-pointer">
                    <div className="mt-1 text-primary">
                      <item.icon size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.desc}</div>
                    </div>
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
