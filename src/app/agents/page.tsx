'use client'

import { LayoutWrapper } from '@/components/layout/LayoutWrapper'
import { AgentConfig } from '@/components/agents/AgentConfig'
import { AgentTesting } from '@/components/agents/AgentTesting'
import { AgentPerformance } from '@/components/agents/AgentPerformance'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Bot, Plus, Play } from 'lucide-react'

export default function AgentsPage() {
  return (
    <LayoutWrapper>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Voice Agents</h1>
        <div className="flex items-center space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Agent
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="config" className="space-y-4">
        <TabsList>
          <TabsTrigger value="config">Configuration</TabsTrigger>
          <TabsTrigger value="testing">Testing</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="config" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Agent Configuration</CardTitle>
              <CardDescription>
                Configure your voice agents with custom prompts and settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AgentConfig />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="testing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Agent Testing</CardTitle>
              <CardDescription>
                Test your voice agents with sample calls
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AgentTesting />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Agent Performance</CardTitle>
              <CardDescription>
                Monitor agent performance metrics and analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AgentPerformance />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </LayoutWrapper>
  )
}