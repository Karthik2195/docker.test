'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminClient({ initialOrders = [], initialProducts = [] }: { initialOrders?: any[], initialProducts?: any[] }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  
  const [product, setProduct] = useState({
    title: '', description: '', price: '', category: 'men', imageUrl: '', videoUrl: ''
  })
  const [imageFile, setImageFile] = useState<File | null>(null)

  const uploadFile = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: formData })
    if (!res.ok) throw new Error("Upload failed")
    const d = await res.json()
    return d.url
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      let finalImageUrl = product.imageUrl
      if (imageFile) {
        finalImageUrl = await uploadFile(imageFile)
      } else if (finalImageUrl.includes('instagram.com/p/') || finalImageUrl.includes('instagram.com/reel/')) {
        const igRes = await fetch('/api/instagram', { method: 'POST', body: JSON.stringify({ url: finalImageUrl }) })
        if (igRes.ok) {
           const igData = await igRes.json()
           finalImageUrl = igData.imageUrl
        } else {
           if (!confirm('Could not extract the Instagram photo automatically due to privacy walls. Proceed with broken URL?')) {
              setLoading(false); return;
           }
        }
      }

      const payload = { ...product, imageUrl: finalImageUrl }
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `/api/products/${editingId}` : '/api/products'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        alert(editingId ? 'Product updated!' : 'Product created successfully!')
        setProduct({ title: '', description: '', price: '', category: 'men', imageUrl: '', videoUrl: '' })
        setImageFile(null)
        setEditingId(null)
        router.refresh()
      } else {
        const data = await res.json()
        alert(data.error)
      }
    } catch(err: any) {
       alert(err.message)
    }
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Permanently delete this product? All related orders will also be wiped.')) return
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
    if (res.ok) router.refresh()
  }

  const startEdit = (p: any) => {
    setEditingId(p.id)
    setProduct({
      title: p.title, description: p.description, price: p.price.toString(), category: p.category, imageUrl: p.imageUrl || '', videoUrl: p.videoUrl || ''
    })
    setImageFile(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setProduct({ title: '', description: '', price: '', category: 'men', imageUrl: '', videoUrl: '' })
    setImageFile(null)
  }

  return (
    <div className="grid" style={{ alignItems: 'start', gridTemplateColumns: '1fr 1fr' }}>
      
      {/* PRODUCT FORM */}
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0 }}>{editingId ? 'Edit Product' : 'Publish Product'}</h2>
          {editingId && <button type="button" onClick={cancelEdit} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Cancel</button>}
        </div>

        <form onSubmit={handlePublish}>
          <div className="form-group">
            <label>Title</label>
            <input required value={product.title} onChange={e => setProduct({...product, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              required 
              value={product.description} 
              onChange={e => setProduct({...product, description: e.target.value})} 
              style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', marginBottom: '1rem', minHeight: '100px', fontFamily: 'inherit', resize: 'vertical' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>Price (₹ INR)</label>
              <input type="number" step="0.01" required value={product.price} onChange={e => setProduct({...product, price: e.target.value})} />
            </div>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label>Category</label>
              <select required value={product.category} onChange={e => setProduct({...product, category: e.target.value})}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
            </div>
          </div>
          <div className="form-group" style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px' }}>
            <label>Photo Upload (Local Machine File)</label>
            <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} style={{ marginBottom: 0, padding: 0, border: 'none', background: 'transparent' }} />
          </div>
          <div className="form-group">
            <label>Or Web Link (Image URL)</label>
            <input value={product.imageUrl} onChange={e => setProduct({...product, imageUrl: e.target.value})} placeholder="https://..." disabled={!!imageFile} />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label>Video URL (Optional Link)</label>
            <input value={product.videoUrl} onChange={e => setProduct({...product, videoUrl: e.target.value})} placeholder="https://..." />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Processing...' : editingId ? 'Update Item' : 'Publish to Store'}
          </button>
        </form>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* VIEW PRODUCTS */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Active Products</h2>
          {initialProducts.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>You haven't published anything yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {initialProducts.map(p => (
                <div key={p.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--bg-primary)', alignItems: 'center' }}>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: '50px', height: '50px', background: 'var(--bg-secondary)', borderRadius: '4px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>N/A</div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.95rem' }}>{p.title}</div>
                    <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem' }}>₹{p.price}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    <button onClick={() => startEdit(p)} className="btn btn-outline" style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}>Edit</button>
                    <button onClick={() => handleDelete(p.id)} className="btn btn-outline" style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}>Del</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* VIEW ORDERS */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Active Order Management</h2>
          {initialOrders.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No orders placed yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {initialOrders.map(order => (
                <div key={order.id} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--bg-primary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, paddingRight: '1rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>
                        {order.items?.map((item: any) => `${item.quantity}x ${item.product.title}`).join(', ')}
                      </span>
                      <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.9rem' }}>₹{order.total}</span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
                       <select 
                         value={order.status} 
                         onChange={async (e) => {
                            const res = await fetch(`/api/orders/${order.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: e.target.value }) });
                            if (res.ok) router.refresh();
                         }}
                         style={{ padding: '0.3rem', fontSize: '0.8rem', borderRadius: '4px', border: '1px solid var(--border)', background: 'var(--bg-secondary)', fontWeight: 600, color: order.status === 'pending' ? '#e67e22' : 'var(--accent)', cursor: 'pointer' }}
                       >
                         <option value="pending">PENDING</option>
                         <option value="shipped">SHIPPED</option>
                         <option value="delivered">DELIVERED</option>
                         <option value="cancelled">CANCELLED</option>
                       </select>
                       <button onClick={async () => {
                         if (!confirm('Permanently wipe this order from the system?')) return;
                         const res = await fetch(`/api/orders/${order.id}`, { method: 'DELETE' });
                         if (res.ok) router.refresh();
                       }} style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.75rem', textDecoration: 'underline' }}>Delete Order</button>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                    <p style={{ marginBottom: '0.2rem' }}><strong style={{ color: 'var(--text-primary)' }}>Customer:</strong> {order.user.email || order.user.phone}</p>
                    <p><strong style={{ color: 'var(--text-primary)' }}>Ordered:</strong> {new Date(order.createdAt).toLocaleString()} | <span style={{ fontFamily: 'monospace' }}>#{order.id.slice(-6)}</span></p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
