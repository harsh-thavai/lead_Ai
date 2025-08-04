'use client'

import { LayoutWrapper } from '@/components/layout/LayoutWrapper'
import { CallsTable } from '@/components/calls/CallsTable'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, Download, Filter } from 'lucide-react'

export default function CallsPage() {
  return (
    <LayoutWrapper>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Calls</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Phone className="mr-2 h-4 w-4" />
            New Call
          </Button>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Call History</CardTitle>
          <CardDescription>
            View and manage all call records, recordings, and transcripts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CallsTable />
        </CardContent>
      </Card>
    </LayoutWrapper>
  )
}