'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function OrderButton({ productId, session }: { productId: string, session: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleOrder = async () => {
    if (!session) {
      router.push('/login')
      return
    }

    try {
      setLoading(true)
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      })

      if (res.ok) {
        alert('Order placed successfully! The owner has been notified.')
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to place order')
      }
    } catch (err) {
      alert('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button 
      className="btn" 
      style={{ width: '100%' }} 
      onClick={handleOrder}
      disabled={loading}
    >
      {loading ? 'Processing...' : 'Order Now'}
    </button>
  )
}
