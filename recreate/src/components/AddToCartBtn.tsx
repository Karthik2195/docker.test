'use client'
import { useCart } from '@/lib/CartContext'

export default function AddToCartBtn({ product }: { product: any }) {
  const { addToCart } = useCart()

  return (
    <button 
      className="btn" 
      style={{ width: '100%', background: 'var(--accent)', marginTop: '0.5rem' }}
      onClick={() => {
        addToCart({
          productId: product.id,
          title: product.title,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity: 1
        })
        const btn = document.getElementById(`btn-${product.id}`)
        if (btn) {
           const orig = btn.innerText;
           btn.innerText = "Added!";
           setTimeout(() => btn.innerText = orig, 1000)
        }
      }}
      id={`btn-${product.id}`}
    >
      Add to Cart
    </button>
  )
}
