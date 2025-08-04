'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Phone, PhoneOff, Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'

const activeCalls = [
  {
    id: '1',
    phone: '+1 (555) 123-4567',
    lead: 'John Doe',
    duration: '2:34',
    status: 'speaking',
    muted: false,
  },
  {
    id: '2',
    phone: '+1 (555) 987-6543',
    lead: 'Jane Smith',
    duration: '1:15',
    status: 'listening',
    muted: true,
  },
]

export function ActiveCalls() {
  const [calls, setCalls] = useState(activeCalls)

  const toggleMute = (callId: string) => {
    setCalls(calls.map(call => 
      call.id === callId ? { ...call, muted: !call.muted } : call
    ))
  }

  const endCall = (callId: string) => {
    setCalls(calls.filter(call => call.id !== callId))
  }

  if (calls.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-muted-foreground">
        No active calls
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {calls.map((call) => (
        <Card key={call.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-green-500" />
                  <span className="font-medium">{call.phone}</span>
                  <Badge variant="secondary">{call.status}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {call.lead} • {call.duration}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleMute(call.id)}
                >
                  {call.muted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => endCall(call.id)}
                >
                  <PhoneOff className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}