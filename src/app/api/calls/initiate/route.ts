import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phone_number, assistant_id, phone_number_id } = body

    // Vapi API call to initiate a call
    const vapiResponse = await fetch('https://api.vapi.ai/call', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.VAPI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        assistantId: assistant_id || process.env.VAPI_ASSISTANT_ID,
        phoneNumberId: phone_number_id || process.env.VAPI_PHONE_NUMBER_ID,
        customer: {
          number: phone_number,
        },
      }),
    })

    if (!vapiResponse.ok) {
      throw new Error('Failed to initiate call with Vapi')
    }

    const vapiCall = await vapiResponse.json()
    console.log('Vapi call initiated:', vapiCall)

    return NextResponse.json({
      success: true,
      call_id: vapiCall.id,
      status: vapiCall.status,
    })
  } catch (error) {
    console.error('Error initiating call:', error)
    return NextResponse.json({ error: 'Failed to initiate call' }, { status: 500 })
  }
}