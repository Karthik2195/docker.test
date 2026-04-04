import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import ReviewForm from '@/components/ReviewForm'

export const dynamic = 'force-dynamic'

export default async function OrdersPage() {
  const session = await getSession()
  if (!session) redirect('/login')

  const orders = await prisma.order.findMany({
    where: { userId: session.userId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: 'desc' }
  })

  // To check reviews they already made we could fetch them, but for visual prototype we will just show the Form!
  const myReviews = await prisma.review.findMany({
    where: { userId: session.userId }
  })

  const hasReviewed = (productId: string) => myReviews.some(r => r.productId === productId)

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h1 className="page-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>My Orders</h1>
      
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>You haven't placed any orders yet.</p>
          <Link href="/" className="btn">Continue Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {orders.map(o => (
            <div key={o.id} className="card" style={{ padding: '1.5rem', border: '1px solid var(--border)' }}>
              
              {/* ORDER HEADER */}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem', background: 'var(--bg-secondary)', margin: '-1.5rem -1.5rem 1.5rem -1.5rem', padding: '1rem 1.5rem', borderRadius: '8px 8px 0 0' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Order Placed</span>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{new Date(o.createdAt).toLocaleDateString()}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Total</span>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>₹{o.total}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Order #</span>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{o.id}</span>
                </div>
              </div>
              
              {/* ITEMS */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', color: o.status === 'pending' ? '#e67e22' : 'var(--accent)', fontWeight: 800 }}>
                  Status: {o.status.toUpperCase()}
                </h3>
                {o.items.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                    {item.product.imageUrl ? (
                      <img src={item.product.imageUrl} alt="" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
                    ) : (
                      <div style={{ width: '100px', height: '100px', background: 'var(--bg-secondary)', borderRadius: '4px' }} />
                    )}
                    <div style={{ flex: 1 }}>
                      <Link href={`/`} style={{ fontWeight: 600, color: 'var(--text-primary)', textDecoration: 'none', fontSize: '1.1rem', marginBottom: '0.3rem', display: 'block' }}>{item.product.title}</Link>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Return eligible through {new Date(new Date(o.createdAt).getTime() + 30*24*60*60*1000).toLocaleDateString()}</div>
                      <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: '0.5rem' }}>₹{item.price} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>× Quantity: {item.quantity}</span></div>
                      
                      {/* Review Logic */}
                      {!hasReviewed(item.productId) ? (
                         <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
                           <p style={{ fontSize: '0.85rem', fontWeight: 600, margin: 0 }}>Review this Product</p>
                           <ReviewForm productId={item.productId} />
                         </div>
                      ) : (
                         <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>★ You have already reviewed this item.</div>
                      )}

                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
