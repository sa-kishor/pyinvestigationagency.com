import { NextResponse } from 'next/server'
import { CONTACT } from '@/lib/constants'

// Rings both phones at the same time; the first to answer takes the call.
function buildVoiceTwiML() {
  const callerId = CONTACT.callRoutingNumber ? ` callerId="${CONTACT.callRoutingNumber}"` : ''
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Dial timeout="30" answerOnBridge="true"${callerId}>
    <Number>${CONTACT.phone}</Number>
    <Number>${CONTACT.phone2}</Number>
  </Dial>
</Response>`
}

export async function GET() {
  return new NextResponse(buildVoiceTwiML(), {
    headers: {
      'Content-Type': 'text/xml; charset=utf-8',
    },
  })
}

export async function POST() {
  return new NextResponse(buildVoiceTwiML(), {
    headers: {
      'Content-Type': 'text/xml; charset=utf-8',
    },
  })
}