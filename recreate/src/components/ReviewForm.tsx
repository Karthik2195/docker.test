'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ReviewForm({ productId }: { productId: string }) {
  const router = useRouter()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [done, setDone] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/reviews', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, rating, comment })
    })
    if(res.ok) {
       setDone(true)
       router.refresh()
    }
  }

  if (done) return <div style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>✓ Review submitted successfully!</div>

  return (
    <form onSubmit={submit} style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
       <select value={rating} onChange={(e)=>setRating(Number(e.target.value))} style={{ padding: '0.2rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
         <option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option>
       </select>
       <input required type="text" placeholder="Write a product review..." value={comment} onChange={e=>setComment(e.target.value)} style={{ flex: 1, padding: '0.3rem 0.5rem', fontSize: '0.8rem', border: '1px solid var(--border)', borderRadius: '4px' }} />
       <button type="submit" className="btn outline" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}>Post</button>
    </form>
  )
}
