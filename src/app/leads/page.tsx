'use client'

import { LayoutWrapper } from '@/components/layout/LayoutWrapper'
import { LeadsTable } from '@/components/leads/LeadsTable'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserPlus, Download, Filter } from 'lucide-react'

export default function LeadsPage() {
  return (
    <LayoutWrapper>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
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
            <UserPlus className="mr-2 h-4 w-4" />
            Add Lead
          </Button>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Leads Database</CardTitle>
          <CardDescription>
            Manage and track all your leads with qualification scoring
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LeadsTable />
        </CardContent>
      </Card>
    </LayoutWrapper>
  )
}