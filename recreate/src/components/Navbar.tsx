'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useCart } from '@/lib/CartContext'

export default function Navbar({ session }: { session: any }) {
  const router = useRouter()
  const { cart, total, removeFromCart, clearCart, isMounted } = useCart()
  const [search, setSearch] = useState('')
  const [cartOpen, setCartOpen] = useState(false)

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.refresh()
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) router.push(`/?q=${encodeURIComponent(search)}`)
  }

  const [paymentPhase, setPaymentPhase] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('Credit Card')

  const triggerPaymentPhase = () => {
    if (!session) {
      setCartOpen(false)
      router.push('/login')
      return 
    }
    setPaymentPhase(true)
  }

  const handleCheckout = async () => {
    const res = await fetch('/api/checkout_sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, paymentMethod })
    })

    if (res.ok) {
      clearCart()
      setPaymentPhase(false)
      setCartOpen(false)
      
      const data = await res.json()
      window.location.href = data.url; // Trigger physical redirect to the Secure Gateway UI
    } else {
      alert("Secure checkout payload generation failed")
    }
  }

  return (
    <>
      <nav className="navbar glass" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container navbar-content" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          
          {/* Vector SVG and Typography Logo */}
          <Link href="/" className="logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: '#111', marginTop: '4px' }}>
            <svg width="46" height="26" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '4px' }}>
              <path d="M50 10 C 60 -5, 70 15, 50 25 L 10 50 C 5 55, 10 60, 20 60 L 80 60 C 90 60, 95 55, 90 50 L 50 25" />
            </svg>
            <span style={{ fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: 900, margin: 0, padding: 0, lineHeight: 1, letterSpacing: '1px' }}>RECREATE</span>
            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '4px', margin: 0, padding: 0, marginTop: '2px' }}>CLOSET</span>
          </Link>

          <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', maxWidth: '500px' }}>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, padding: '0.6rem 1rem', borderRadius: '4px 0 0 4px', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
            />
            <button type="submit" className="btn" style={{ borderRadius: '0 4px 4px 0', padding: '0 1.5rem' }}>Search</button>
          </form>

          <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link href="/?category=men">Men</Link>
            <Link href="/?category=women">Women</Link>
            <Link href="/?category=kids">Kids</Link>
            
            <button 
              onClick={() => setCartOpen(true)}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', color: 'var(--text-primary)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              {isMounted && cart.length > 0 && (
                <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--accent)', color: 'white', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>

            {session ? (
              <>
                <Link href="/orders" style={{ fontSize: '0.9rem', fontWeight: 600 }}>My Orders</Link>
                {session.role === 'owner' && (
                  <Link href="/admin" style={{ color: 'var(--accent)', fontWeight: 700 }}>Admin</Link>
                )}
                <button 
                  onClick={handleLogout} 
                  className="btn btn-outline" 
                  style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login">Login</Link>
                <Link href="/register" className="btn" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Recreate Brand Sub-Nav Bar */}
      <div style={{ background: '#232f3e', color: '#fff', padding: '8px 20px', fontSize: '14px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap', borderTop: '1px solid #3a4553' }}>
        <div style={{ fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '18px', lineHeight: 1 }}>☰</span> All
        </div>
        <Link href="/?category=men" style={{ color: '#fff', textDecoration: 'none', cursor: 'pointer', padding: '2px 5px' }}>Men</Link>
        <Link href="/?category=women" style={{ color: '#fff', textDecoration: 'none', cursor: 'pointer', padding: '2px 5px' }}>Women</Link>
        <Link href="/?category=kids" style={{ color: '#fff', textDecoration: 'none', cursor: 'pointer', padding: '2px 5px' }}>Kids</Link>
        <Link href="/" style={{ color: '#fff', textDecoration: 'none', cursor: 'pointer', padding: '2px 5px' }}>Styles</Link>
        <span style={{ cursor: 'pointer', padding: '2px 5px' }}>Best Sellers</span>
        <span style={{ cursor: 'pointer', padding: '2px 5px' }}>Today's Deals</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
           Contact: 2342688144
        </div>
      </div>

      {/* CART DRAWER */}
      {cartOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '400px', maxWidth: '100vw', background: 'var(--bg-primary)', height: '100%', display: 'flex', flexDirection: 'column', boxShadow: '-5px 0 15px rgba(0,0,0,0.1)' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>Shopping Cart</h2>
              <button onClick={() => setCartOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.8rem', color: 'var(--text-secondary)' }}>&times;</button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {cart.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>Your shopping cart is empty.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cart.map(item => (
                    <div key={item.productId} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                      ) : (
                        <div style={{ width: '60px', height: '60px', background: 'var(--bg-secondary)', borderRadius: '8px' }} />
                      )}
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{item.title}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity} × ₹{item.price}</div>
                        <div style={{ fontWeight: 700, color: 'var(--accent)' }}>₹{item.price * item.quantity}</div>
                      </div>
                      <button onClick={() => removeFromCart(item.productId)} style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 800 }}>
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              
              {paymentPhase ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', animation: 'slideIn 0.2s ease-out' }}>
                  <h4 style={{ margin: 0, fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Select Payment Method</h4>
                  
                  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                    <input type="radio" name="payment" value="Credit Card" checked={paymentMethod === 'Credit Card'} onChange={(e)=>setPaymentMethod(e.target.value)} /> 
                    <span>Credit / Debit Card</span>
                  </label>
                  
                  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                    <input type="radio" name="payment" value="UPI" checked={paymentMethod === 'UPI'} onChange={(e)=>setPaymentMethod(e.target.value)} /> 
                    <span>UPI / Net Banking</span>
                  </label>
                  
                  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                    <input type="radio" name="payment" value="Cash On Delivery" checked={paymentMethod === 'Cash On Delivery'} onChange={(e)=>setPaymentMethod(e.target.value)} /> 
                    <span>Cash on Delivery</span>
                  </label>

                  <button onClick={handleCheckout} className="btn" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', marginTop: '0.5rem', background: '#27ae60' }}>
                     Verify & Pay ₹{total.toFixed(2)}
                  </button>
                  <button onClick={()=>setPaymentPhase(false)} style={{ color: 'var(--text-secondary)', border: 'none', background: 'transparent', cursor: 'pointer', textDecoration: 'underline' }}>Go back to cart</button>
                </div>
              ) : (
                <button onClick={triggerPaymentPhase} className="btn" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={cart.length === 0}>
                  Proceed to Checkout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
