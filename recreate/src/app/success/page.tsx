import Link from 'next/link'
import ClientAlert from './ClientAlert'

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order_id?: string }> }) {
  const p = await searchParams;
  return (
    <div style={{ textAlign: 'center', marginTop: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
       <ClientAlert />
       <div style={{ background: '#e8f8f5', padding: '3rem 4rem', borderRadius: '1rem', border: '1px solid #27ae60' }}>
         <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#27ae60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
           <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
           <polyline points="22 4 12 14.01 9 11.01"></polyline>
         </svg>
         <h1 style={{ color: '#27ae60', fontSize: '2.5rem', margin: '0 0 1rem 0' }}>Payment Successful!</h1>
         <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>
            Your transaction has been securely processed and officially validated.
         </p>
         <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', border: '1px dashed var(--border)', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Official Reference ID</span>
            <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'monospace' }}>#{p.order_id || 'PROD-AUTH-001'}</span>
         </div>
         <Link href="/orders" className="btn" style={{ padding: '1rem 2rem' }}>Proceed to My Orders</Link>
       </div>
    </div>
  )
}
