import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import AdminClient from './AdminClient'

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getSession()
  
  if (!session || session.role !== 'owner') {
    redirect('/login')
  }

  const orders = await prisma.order.findMany({
    include: { items: { include: { product: true } }, user: true },
    orderBy: { createdAt: 'desc' }
  })

  // Expose active products to the client
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div>
      <h1 className="page-title" style={{ textAlign: 'left', marginTop: '2rem' }}>Owner Dashboard</h1>
      <AdminClient initialOrders={orders} initialProducts={products} />
    </div>
  )
}
