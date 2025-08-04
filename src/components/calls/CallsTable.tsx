'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Play, Eye, Search, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const callsData = [
  {
    id: '1',
    phone: '+1 (555) 123-4567',
    status: 'completed',
    duration: '4:32',
    lead: 'John Doe',
    company: 'Tech Corp',
    transcript: 'Customer interested in our enterprise solution...',
    recording: true,
    date: '2024-01-15',
    time: '14:30',
  },
  {
    id: '2',
    phone: '+1 (555) 987-6543',
    status: 'completed',
    duration: '2:15',
    lead: 'Jane Smith',
    company: 'Startup Inc',
    transcript: 'Requested pricing information for basic plan...',
    recording: true,
    date: '2024-01-15',
    time: '13:45',
  },
  {
    id: '3',
    phone: '+1 (555) 456-7890',
    status: 'failed',
    duration: '0:45',
    lead: 'Mike Johnson',
    company: 'Mega Corp',
    transcript: 'Call disconnected after 45 seconds...',
    recording: false,
    date: '2024-01-15',
    time: '12:20',
  },
  {
    id: '4',
    phone: '+1 (555) 321-6547',
    status: 'completed',
    duration: '5:18',
    lead: 'Sarah Wilson',
    company: 'Innovation Labs',
    transcript: 'Highly qualified lead, ready for demo...',
    recording: true,
    date: '2024-01-14',
    time: '16:15',
  },
  {
    id: '5',
    phone: '+1 (555) 654-3210',
    status: 'in-progress',
    duration: '1:23',
    lead: 'David Brown',
    company: 'Global Solutions',
    transcript: 'Currently discussing requirements...',
    recording: true,
    date: '2024-01-14',
    time: '15:30',
  },
]

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'completed':
      return 'default'
    case 'in-progress':
      return 'secondary'
    case 'failed':
      return 'destructive'
    case 'pending':
      return 'outline'
    default:
      return 'outline'
  }
}

export function CallsTable() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredCalls = callsData.filter(call => {
    const matchesSearch = call.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.lead.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || call.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search calls..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Lead</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Transcript</TableHead>
              <TableHead>Recording</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCalls.map((call) => (
              <TableRow key={call.id}>
                <TableCell className="font-medium">{call.phone}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(call.status)}>
                    {call.status}
                  </Badge>
                </TableCell>
                <TableCell>{call.duration}</TableCell>
                <TableCell>{call.lead}</TableCell>
                <TableCell>{call.company}</TableCell>
                <TableCell className="max-w-xs truncate">
                  {call.transcript}
                </TableCell>
                <TableCell>
                  {call.recording ? (
                    <Button variant="ghost" size="sm">
                      <Play className="h-4 w-4" />
                    </Button>
                  ) : (
                    <span className="text-muted-foreground text-sm">N/A</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{call.date}</div>
                    <div className="text-muted-foreground">{call.time}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      {call.recording && (
                        <DropdownMenuItem>
                          <Play className="mr-2 h-4 w-4" />
                          Play Recording
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem>
                        Download Transcript
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}