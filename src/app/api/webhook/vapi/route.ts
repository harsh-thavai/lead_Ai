import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Vapi webhook received:', body)

    // Handle different Vapi webhook events
    const { type, call } = body

    if (type === 'call.started') {
      // Handle call started event
      const newCall = await db.call.create({
        data: {
          phone_number: call.phoneNumber || call.from,
          status: 'in-progress',
          vapi_call_id: call.id,
          created_at: new Date(),
          updated_at: new Date(),
        },
      })
      console.log('Created new call:', newCall)
    }

    if (type === 'call.ended') {
      // Handle call ended event
      const updatedCall = await db.call.update({
        where: { vapi_call_id: call.id },
        data: {
          status: call.status === 'completed' ? 'completed' : 'failed',
          duration: call.duration,
          recording_url: call.recordingUrl,
          transcript: call.transcript,
          updated_at: new Date(),
        },
      })
      console.log('Updated call:', updatedCall)
    }

    if (type === 'call.transcript') {
      // Handle transcript event
      if (call.transcript) {
        await db.call.update({
          where: { vapi_call_id: call.id },
          data: {
            transcript: call.transcript,
            updated_at: new Date(),
          },
        })
      }
    }

    // Forward to n8n webhook
    try {
      const n8nResponse = await fetch(process.env.N8N_WEBHOOK_URL!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })
      console.log('Forwarded to n8n:', n8nResponse.status)
    } catch (error) {
      console.error('Error forwarding to n8n:', error)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error handling Vapi webhook:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}