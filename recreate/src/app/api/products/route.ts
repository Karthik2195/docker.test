import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  
  const where = category ? { category } : {}
  const products = await prisma.product.findMany({ where, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'owner') {
    return NextResponse.json({ error: 'Unauthorized. Owner access required.' }, { status: 403 })
  }

  try {
    const data = await req.json()
    const product = await prisma.product.create({
      data: {
        title: data.title,
        description: data.description,
        price: parseFloat(data.price),
        category: data.category,
        imageUrl: data.imageUrl,
        videoUrl: data.videoUrl
      }
    })
    return NextResponse.json(product)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
