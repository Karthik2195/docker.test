import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const orderId = url.searchParams.get('order_id')
  
  // Directly simulate successful Stripe return parameters
  return NextResponse.redirect(`${url.origin}/success?order_id=${orderId}`)
}
