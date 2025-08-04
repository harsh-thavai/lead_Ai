'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Play, Eye, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const recentCalls = [
  {
    id: '1',
    phone: '+1 (555) 123-4567',
    status: 'completed',
    duration: '4:32',
    lead: 'John Doe',
    time: '2 min ago',
  },
  {
    id: '2',
    phone: '+1 (555) 987-6543',
    status: 'completed',
    duration: '2:15',
    lead: 'Jane Smith',
    time: '15 min ago',
  },
  {
    id: '3',
    phone: '+1 (555) 456-7890',
    status: 'failed',
    duration: '0:45',
    lead: 'Mike Johnson',
    time: '1 hour ago',
  },
  {
    id: '4',
    phone: '+1 (555) 321-6547',
    status: 'completed',
    duration: '5:18',
    lead: 'Sarah Wilson',
    time: '2 hours ago',
  },
  {
    id: '5',
    phone: '+1 (555) 654-3210',
    status: 'in-progress',
    duration: '1:23',
    lead: 'David Brown',
    time: '3 hours ago',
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
    default:
      return 'outline'
  }
}

export function RecentCalls() {
  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Lead</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentCalls.map((call) => (
              <TableRow key={call.id}>
                <TableCell className="font-medium">{call.phone}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(call.status)}>
                    {call.status}
                  </Badge>
                </TableCell>
                <TableCell>{call.duration}</TableCell>
                <TableCell>{call.lead}</TableCell>
                <TableCell className="text-muted-foreground">{call.time}</TableCell>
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
                      <DropdownMenuItem>
                        <Play className="mr-2 h-4 w-4" />
                        Play Recording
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