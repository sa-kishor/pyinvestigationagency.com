import { NextResponse } from 'next/server'
import { CONTACT } from '@/lib/constants'

function buildVoiceTwiML() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Dial callerId="${CONTACT.callRoutingNumber}">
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