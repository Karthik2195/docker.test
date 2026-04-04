import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { productId, rating, comment } = await req.json()
    const review = await prisma.review.create({
      data: { userId: session.userId, productId, rating: Number(rating), comment }
    })
    return NextResponse.json(review)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
