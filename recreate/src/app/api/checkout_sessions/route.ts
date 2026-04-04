import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2025-01-27.acacia' as any, // specify whatever type works, or omit
})

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { items, paymentMethod } = await req.json()
    // items: { productId, title, price, quantity, imageUrl }[]
    
    if (!items || items.length === 0) return NextResponse.json({ error: 'Empty cart' }, { status: 400 })
    
    // In a real prod Stripe scenario, you need accurate matching or you pass price data securely
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'inr',
        product_data: {
          name: item.title,
          images: item.imageUrl ? [item.imageUrl] : [],
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects minor units (paise)
      },
      quantity: item.quantity,
    }))

    // Calculate total for local Prisma creation
    const total = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)

    // Draft the Prisma order as PENDING so Stripe can correlate it later via webhook.
    // For this prototype, we'll create it now as PENDING.
    const order = await prisma.order.create({
      data: {
        userId: session.userId,
        total: total,
        status: 'pending',
        items: {
          create: items.map((item: any) => ({
            product: { connect: { id: item.productId } },
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    })

    // If no Stripe key is configured locally during dev, aggressively mock a success redirect
    if (!process.env.STRIPE_SECRET_KEY && process.env.NODE_ENV !== 'production') {
      return NextResponse.json({ url: `/api/checkout_success_mock?order_id=${order.id}` })
    }

    // Configure the Stripe checkout portal
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}`,
      metadata: { orderId: order.id },
    })

    return NextResponse.json({ url: stripeSession.url })

  } catch (err: any) {
    console.error("Stripe Error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
