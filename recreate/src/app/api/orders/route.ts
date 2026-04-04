import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { items } = await req.json()
    
    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Empty cart' }, { status: 400 })
    }

    const total = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)

    const order = await prisma.order.create({
      data: {
        userId: session.userId,
        total: total,
        items: {
          create: items.map((item: any) => ({
             product: { connect: { id: item.productId } },
             quantity: item.quantity,
             price: item.price
          }))
        }
      }
    })

    console.log(`[ALERT] New Multi-item Order Received! User ${session.userId} | Total: ₹${total} | Order ID: ${order.id}`)

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 })

  } catch (error: any) {
    console.error("Checkout Error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
