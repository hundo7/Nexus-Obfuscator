import { User, Laptop, Bell, Shield, Key, Globe, Moon, Sun } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

export function Settings() {
  const { user } = useAuth()

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and tool preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-1">
          {[
            { name: 'Profile', icon: User, active: true },
            { name: 'Preferences', icon: Laptop },
            { name: 'Notifications', icon: Bell },
            { name: 'Security', icon: Shield },
            { name: 'API Access', icon: Key },
            { name: 'Billing', icon: Globe },
          ].map((item) => (
            <Button
              key={item.name}
              variant="ghost"
              className={cn(
                "w-full justify-start font-medium",
                item.active ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              )}
            >
              <item.icon size={18} className="mr-3" /> {item.name}
            </Button>
          ))}
        </aside>

        <div className="md:col-span-3 space-y-6">
          <Card className="border-border/40 bg-card/50">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and how others see you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center font-bold text-2xl text-primary border-2 border-primary/20">
                  {user?.email?.[0].toUpperCase()}
                </div>
                <Button variant="outline">Change Avatar</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" placeholder="RobloxDev" defaultValue={user?.displayName || ''} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user?.email || ''} disabled />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Input id="bio" placeholder="Professional Roblox Developer specializing in Game Security." />
              </div>

              <Button className="font-bold px-8">Save Profile</Button>
            </CardContent>
          </Card>

          <Card className="border-border/40 bg-card/50">
            <CardHeader>
              <CardTitle>Application Preferences</CardTitle>
              <CardDescription>Customize your experience within RobloxSuite.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Dark Mode</Label>
                  <p className="text-xs text-muted-foreground">Toggle between light and dark theme.</p>
                </div>
                <div className="flex items-center bg-accent/50 rounded-lg p-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-md bg-card shadow-sm"><Moon size={14} /></Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-md text-muted-foreground"><Sun size={14} /></Button>
                </div>
              </div>
              <Separator className="bg-border/40" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-Obfuscation</Label>
                  <p className="text-xs text-muted-foreground">Automatically obfuscate scripts on save.</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Real-time Analysis</Label>
                  <p className="text-xs text-muted-foreground">Analyze code for vulnerabilities while typing.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
