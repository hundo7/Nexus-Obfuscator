import React, { useState, useEffect } from 'react'
import { Library, Plus, Search, Code2, Tag, Copy, Trash2, MoreVertical } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { toast } from 'sonner'
import { blink } from '../lib/blink'
import { useAuth } from '../hooks/use-auth'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '../components/ui/dialog'
import { Textarea } from '../components/ui/textarea'
import { Label } from '../components/ui/label'

interface Snippet {
  id: string
  title: string
  code: string
  category: string
  tags: string[]
  createdAt: string
}

const SYSTEM_SNIPPETS = [
  {
    id: 'sys_1',
    title: 'Advanced Raycasting',
    category: 'World',
    tags: ['Physics', 'Raycast'],
    code: `-- Advanced Raycast Wrapper\nlocal function castRay(origin, direction, blacklist)\n    local params = RaycastParams.new()\n    params.FilterDescendantsInstances = blacklist\n    params.FilterType = Enum.RaycastFilterType.Blacklist\n    return workspace:Raycast(origin, direction, params)\nend`
  },
  {
    id: 'sys_2',
    title: 'Character Movement Logic',
    category: 'Character',
    tags: ['Movement', 'Humanoid'],
    code: `-- Custom Movement Speed\nlocal function setSpeed(character, speed)\n    local humanoid = character:FindFirstChildOfClass("Humanoid")\n    if humanoid then\n        humanoid.WalkSpeed = speed\n    end\nend`
  },
  {
    id: 'sys_3',
    title: 'Remote Event Protection',
    category: 'Security',
    tags: ['Security', 'Remotes'],
    code: `-- Secure Remote Server-side\nRemoteEvent.OnServerEvent:Connect(function(player, ...)\n    -- Add sanity checks here\n    if typeof(player) ~= "Instance" or not player:IsA("Player") then return end\nend)`
  }
]

export function Snippets() {
  const { user } = useAuth()
  const [snippets, setSnippets] = useState<Snippet[]>([])
  const [search, setSearch] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  
  const [newSnippet, setNewSnippet] = useState({
    title: '',
    category: 'General',
    code: '',
    tags: ''
  })

  useEffect(() => {
    fetchSnippets()
  }, [user])

  const fetchSnippets = async () => {
    if (!user) return
    try {
      const userSnippets = await blink.db.snippets.list({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' }
      })
      
      const formattedSnippets = userSnippets.map((s: any) => ({
        ...s,
        tags: s.tags ? s.tags.split(',') : []
      }))

      setSnippets([...SYSTEM_SNIPPETS, ...formattedSnippets] as Snippet[])
    } catch (error) {
      console.error('Failed to fetch snippets:', error)
      setSnippets(SYSTEM_SNIPPETS as Snippet[])
    }
  }

  const handleAddSnippet = async () => {
    if (!newSnippet.title || !newSnippet.code) {
      toast.error('Title and Code are required.')
      return
    }

    try {
      await blink.db.snippets.create({
        userId: user?.id,
        title: newSnippet.title,
        category: newSnippet.category,
        code: newSnippet.code,
        tags: newSnippet.tags
      })
      
      toast.success('Snippet saved!')
      setIsAdding(false)
      setNewSnippet({ title: '', category: 'General', code: '', tags: '' })
      fetchSnippets()
    } catch (error) {
      toast.error('Failed to save snippet.')
    }
  }

  const handleDeleteSnippet = async (id: string) => {
    if (id.startsWith('sys_')) {
      toast.error('Cannot delete system snippets.')
      return
    }

    try {
      await blink.db.snippets.delete(id)
      toast.success('Snippet deleted.')
      fetchSnippets()
    } catch (error) {
      toast.error('Failed to delete snippet.')
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Snippet copied!')
  }

  const filteredSnippets = snippets.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase()) ||
    s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Snippet Library</h1>
          <p className="text-muted-foreground">Store and reuse your best Roblox code patterns.</p>
        </div>
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="rounded-full shadow-lg shadow-primary/10">
              <Plus size={18} className="mr-2" /> New Snippet
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-card border-border/40">
            <DialogHeader>
              <DialogTitle>Add New Snippet</DialogTitle>
              <DialogDescription>Save a new code pattern to your library.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g. DataStore Wrapper" 
                    value={newSnippet.title}
                    onChange={e => setNewSnippet(s => ({ ...s, title: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input 
                    id="category" 
                    placeholder="General" 
                    value={newSnippet.category}
                    onChange={e => setNewSnippet(s => ({ ...s, category: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input 
                  id="tags" 
                  placeholder="Physics, UI, Networking" 
                  value={newSnippet.tags}
                  onChange={e => setNewSnippet(s => ({ ...s, tags: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Lua Code</Label>
                <Textarea 
                  id="code" 
                  placeholder="-- Your code here" 
                  className="min-h-[200px] font-mono text-sm" 
                  value={newSnippet.code}
                  onChange={e => setNewSnippet(s => ({ ...s, code: e.target.value }))}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button onClick={handleAddSnippet}>Save Snippet</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center relative max-w-md">
        <Search className="absolute left-3 text-muted-foreground" size={18} />
        <Input 
          placeholder="Search snippets, categories, or tags..." 
          className="pl-10 bg-card/50 border-border/40"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSnippets.map((snippet) => (
          <Card key={snippet.id} className="border-border/40 bg-card/50 hover:bg-card/80 transition-all group overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mb-3">
                  <Code2 size={20} />
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => copyToClipboard(snippet.code)} className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Copy size={16} />
                  </Button>
                  {!snippet.id.startsWith('sys_') && (
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteSnippet(snippet.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                      <Trash2 size={16} />
                    </Button>
                  )}
                </div>
              </div>
              <CardTitle className="text-lg leading-tight mb-1">{snippet.title}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0 h-4 border-none bg-primary/5 text-primary">
                  {snippet.category}
                </Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <pre className="text-xs font-mono p-4 rounded-lg bg-black/40 border border-border/50 text-muted-foreground h-32 overflow-hidden mask-fade-bottom">
                  <code>{snippet.code}</code>
                </pre>
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button variant="outline" size="sm" onClick={() => copyToClipboard(snippet.code)} className="bg-card/90 backdrop-blur-sm">
                    Copy Full Code
                   </Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {snippet.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Tag size={10} /> {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSnippets.length === 0 && (
        <div className="text-center py-20 bg-accent/20 rounded-2xl border border-dashed border-border/40">
          <Library className="mx-auto text-muted-foreground mb-4 opacity-20" size={48} />
          <h3 className="text-lg font-medium">No snippets found</h3>
          <p className="text-muted-foreground">Try a different search term or add a new snippet.</p>
        </div>
      )}
    </div>
  )
}
