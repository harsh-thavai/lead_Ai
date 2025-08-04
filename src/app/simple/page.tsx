'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, Loader2, CheckCircle, XCircle, Activity } from 'lucide-react'

export default function SimpleDashboard() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const makeCall = async () => {
    if (!phoneNumber.trim()) {
      setError('Please enter a phone number')
      return
    }

    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/calls/initiate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: phoneNumber,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to initiate call')
      }

      setResult(data)
      setPhoneNumber('')
    } catch (error) {
      console.error('Error making call:', error)
      setError(error instanceof Error ? error.message : 'Failed to initiate call')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Lead Scout AI</h1>
          <p className="text-muted-foreground">Voice Agent Dashboard</p>
        </div>

        {/* Call Initiator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>Make a Call</span>
            </CardTitle>
            <CardDescription>
              Initiate a voice call using Vapi AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                type="tel"
                placeholder="Enter phone number (e.g., +15551234567)"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={isLoading}
                className="flex-1"
              />
              <Button 
                onClick={makeCall} 
                disabled={isLoading || !phoneNumber.trim()}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Phone className="h-4 w-4" />
                )}
              </Button>
            </div>
            
            {error && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded">
                <XCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}
            
            {result && (
              <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm">Call initiated successfully! ID: {result.call_id}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>System Status</span>
            </CardTitle>
            <CardDescription>
              Integration status and health
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center justify-between p-3 border rounded">
                <span>Vapi AI</span>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Connected
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded">
                <span>n8n Webhook</span>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded">
                <span>Database</span>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Online
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded">
                <span>Webhook Endpoint</span>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Ready
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Webhook Information */}
        <Card>
          <CardHeader>
            <CardTitle>Webhook Information</CardTitle>
            <CardDescription>
              Your webhook endpoint for receiving Vapi events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Webhook URL</label>
                <div className="mt-1 p-3 bg-muted rounded font-mono text-sm">
                  {typeof window !== 'undefined' ? `${window.location.origin}/api/webhook/vapi` : '/api/webhook/vapi'}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">n8n Forwarding URL</label>
                <div className="mt-1 p-3 bg-muted rounded font-mono text-sm">
                  {process.env.N8N_WEBHOOK_URL}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>
              Overview of your voice agent activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 border rounded">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Total Calls</div>
              </div>
              <div className="text-center p-4 border rounded">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Active Calls</div>
              </div>
              <div className="text-center p-4 border rounded">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Leads Generated</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}