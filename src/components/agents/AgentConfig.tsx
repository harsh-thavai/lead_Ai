'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Bot, Save, Trash2, Copy } from 'lucide-react'

const agentsData = [
  {
    id: '1',
    name: 'Sales Agent',
    vapi_assistant_id: '3dbcc623-2733-4fdd-8dbd-1f4b94671a86',
    status: 'active',
    configuration: {
      voice: 'alloy',
      prompt: 'You are a professional sales assistant. Qualify leads and gather information about their needs.',
      language: 'en-US',
      max_duration: 300,
    },
  },
  {
    id: '2',
    name: 'Support Agent',
    vapi_assistant_id: 'assistant_2',
    status: 'inactive',
    configuration: {
      voice: 'echo',
      prompt: 'You are a customer support agent. Help customers with their inquiries and resolve issues.',
      language: 'en-US',
      max_duration: 600,
    },
  },
]

export function AgentConfig() {
  const [agents, setAgents] = useState(agentsData)
  const [selectedAgent, setSelectedAgent] = useState(agentsData[0])
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = () => {
    setIsEditing(false)
    // In a real app, this would save to the backend
  }

  const handleDelete = (agentId: string) => {
    setAgents(agents.filter(agent => agent.id !== agentId))
    if (selectedAgent.id === agentId && agents.length > 1) {
      setSelectedAgent(agents.find(agent => agent.id !== agentId)!)
    }
  }

  const handleDuplicate = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId)
    if (agent) {
      const newAgent = {
        ...agent,
        id: Date.now().toString(),
        name: `${agent.name} (Copy)`,
        status: 'inactive',
      }
      setAgents([...agents, newAgent])
    }
  }

  return (
    <div className="space-y-6">
      {/* Agent List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <Card 
            key={agent.id} 
            className={`cursor-pointer transition-colors ${
              selectedAgent.id === agent.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedAgent(agent)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{agent.name}</CardTitle>
                <Badge variant={agent.status === 'active' ? 'default' : 'secondary'}>
                  {agent.status}
                </Badge>
              </div>
              <CardDescription className="text-sm">
                Vapi ID: {agent.vapi_assistant_id}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Voice: {agent.configuration.voice}
                </div>
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDuplicate(agent.id)
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(agent.id)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Agent Configuration Form */}
      {selectedAgent && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="h-5 w-5" />
                  <span>{selectedAgent.name}</span>
                </CardTitle>
                <CardDescription>
                  Configure your voice agent settings
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </Button>
                {isEditing && (
                  <Button onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Agent Name</Label>
                <Input
                  id="name"
                  value={selectedAgent.name}
                  onChange={(e) => setSelectedAgent({...selectedAgent, name: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vapi_id">Vapi Assistant ID</Label>
                <Input
                  id="vapi_id"
                  value={selectedAgent.vapi_assistant_id}
                  onChange={(e) => setSelectedAgent({...selectedAgent, vapi_assistant_id: e.target.value})}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="voice">Voice</Label>
              <Select 
                value={selectedAgent.configuration.voice} 
                onValueChange={(value) => setSelectedAgent({
                  ...selectedAgent, 
                  configuration: {...selectedAgent.configuration, voice: value}
                })}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alloy">Alloy</SelectItem>
                  <SelectItem value="echo">Echo</SelectItem>
                  <SelectItem value="fable">Fable</SelectItem>
                  <SelectItem value="onyx">Onyx</SelectItem>
                  <SelectItem value="nova">Nova</SelectItem>
                  <SelectItem value="shimmer">Shimmer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prompt">Prompt</Label>
              <Textarea
                id="prompt"
                value={selectedAgent.configuration.prompt}
                onChange={(e) => setSelectedAgent({
                  ...selectedAgent, 
                  configuration: {...selectedAgent.configuration, prompt: e.target.value}
                })}
                disabled={!isEditing}
                rows={4}
                placeholder="Enter the agent's prompt and instructions..."
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select 
                  value={selectedAgent.configuration.language} 
                  onValueChange={(value) => setSelectedAgent({
                    ...selectedAgent, 
                    configuration: {...selectedAgent.configuration, language: value}
                  })}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="en-GB">English (UK)</SelectItem>
                    <SelectItem value="es-ES">Spanish</SelectItem>
                    <SelectItem value="fr-FR">French</SelectItem>
                    <SelectItem value="de-DE">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="max_duration">Max Duration (seconds)</Label>
                <Input
                  id="max_duration"
                  type="number"
                  value={selectedAgent.configuration.max_duration}
                  onChange={(e) => setSelectedAgent({
                    ...selectedAgent, 
                    configuration: {...selectedAgent.configuration, max_duration: parseInt(e.target.value)}
                  })}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="status"
                checked={selectedAgent.status === 'active'}
                onCheckedChange={(checked) => setSelectedAgent({
                  ...selectedAgent, 
                  status: checked ? 'active' : 'inactive'
                })}
                disabled={!isEditing}
              />
              <Label htmlFor="status">Active</Label>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}