import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string, category?: string }> }) {
  const p = await searchParams;
  const searchQ = p.q || '';
  const category = p.category || '';

  // Standard Product View: If the user searches or filters a category, show a simple list!
  if (searchQ || category) {
    const where: any = {};
    if (searchQ) {
      where.OR = [
        { title: { contains: searchQ } },
        { description: { contains: searchQ } }
      ];
    }
    if (category) {
      where.category = category;
    }
    
    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { reviews: true }
    });

    return (
      <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '2rem' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
            {searchQ ? `Search results for "${searchQ}"` : `${category.charAt(0).toUpperCase() + category.slice(1)}'s Collection`}
          </h2>
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="product-grid">
              {products.map((product: any) => {
                const totalRating = product.reviews.reduce((acc: number, cur: any) => acc + cur.rating, 0)
                const avgRating = product.reviews.length > 0 ? (totalRating / product.reviews.length).toFixed(1) : 'No Ratings'
                
                return (
                  <Link href={`/products/${product.id}`} key={product.id} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                    {product.imageUrl ? (
                      <div style={{ width: '100%', height: '280px', background: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border)' }}>
                        <img src={product.imageUrl} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      </div>
                    ) : (
                      <div style={{ width: '100%', height: '280px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Image</div>
                    )}
                    <div style={{ padding: '1.25rem' }}>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{product.title}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#f0c14b', fontWeight: 600 }}>
                        <span>★ {avgRating}</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 400 }}>({product.reviews.length})</span>
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>₹{product.price.toFixed(2)}</div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  }

  // AMAZON STOREFRONT MODE 
  const allProducts = await prisma.product.findMany({ orderBy: { createdAt: 'desc' }, take: 15, include: { reviews: true } });
  
  // Categorically isolate images for the grid
  const extractImages = (cat: string) => {
    return allProducts.filter(p => p.category === cat).slice(0, 4);
  }
  const menDisplay = extractImages('men')
  const womenDisplay = extractImages('women')
  const kidsDisplay = extractImages('kids')

  return (
    <div style={{ backgroundColor: '#e3e6e6', minHeight: '100vh', paddingBottom: '3rem' }}>
      
      {/* 🌟 Amazon Hero Banner Component */}
      <div style={{ position: 'relative', width: '100%', height: '450px', backgroundColor: '#e3e6e6' }}>
         {/* Force gradient fade mask to merge dynamically into the e3e6e6 body block */}
         <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, zIndex: 1, background: 'linear-gradient(to bottom, rgba(227,230,230,0) 60%, rgba(227,230,230,1) 100%)' }}></div>
         <img src="/hero_banner.png" alt="Recreate Fashion Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* 🛍 Amazon 4-Box Structural Layout */}
      <div style={{ maxWidth: '1500px', margin: '-180px auto 0 auto', position: 'relative', zIndex: 2, padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
         
         {/* Grid 1 */}
         <div style={{ backgroundColor: '#fff', padding: '20px', zIndex: 3 }}>
            <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '14px', marginTop: 0 }}>Men's Premium Styles</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', height: '260px' }}>
               {menDisplay.map((p, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                     {p.imageUrl && <img src={p.imageUrl} style={{ width: '100%', height: '100px', objectFit: 'cover' }}/>}
                     <span style={{ fontSize: '12px', marginTop: '4px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{p.title}</span>
                  </div>
               ))}
               {menDisplay.length === 0 && <span style={{ color: '#666', fontSize: '13px' }}>Add men's clothing in Admin!</span>}
            </div>
            <Link href="/?category=men" style={{ color: '#007185', fontSize: '13px', textDecoration: 'none', display: 'block', marginTop: '14px' }}>Shop now</Link>
         </div>

         {/* Grid 2 */}
         <div style={{ backgroundColor: '#fff', padding: '20px', zIndex: 3 }}>
            <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '14px', marginTop: 0 }}>Women's Collection</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', height: '260px' }}>
               {womenDisplay.map((p, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                     {p.imageUrl && <img src={p.imageUrl} style={{ width: '100%', height: '100px', objectFit: 'cover' }}/>}
                     <span style={{ fontSize: '12px', marginTop: '4px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{p.title}</span>
                  </div>
               ))}
               {womenDisplay.length === 0 && <span style={{ color: '#666', fontSize: '13px' }}>Add women's clothing in Admin!</span>}
            </div>
            <Link href="/?category=women" style={{ color: '#007185', fontSize: '13px', textDecoration: 'none', display: 'block', marginTop: '14px' }}>See all deals</Link>
         </div>

         {/* Grid 3 */}
         <div style={{ backgroundColor: '#fff', padding: '20px', zIndex: 3 }}>
            <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '14px', marginTop: 0 }}>Discover Kids & Toys</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', height: '260px' }}>
               {kidsDisplay.map((p, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                     {p.imageUrl && <img src={p.imageUrl} style={{ width: '100%', height: '100px', objectFit: 'cover' }}/>}
                     <span style={{ fontSize: '12px', marginTop: '4px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{p.title}</span>
                  </div>
               ))}
               {kidsDisplay.length === 0 && <span style={{ color: '#666', fontSize: '13px' }}>Add kids items in Admin!</span>}
            </div>
            <Link href="/?category=kids" style={{ color: '#007185', fontSize: '13px', textDecoration: 'none', display: 'block', marginTop: '14px' }}>Explore more</Link>
         </div>

         {/* Grid 4 */}
         <div style={{ backgroundColor: '#fff', padding: '20px', zIndex: 3, display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '14px', marginTop: 0 }}>Start Recreating today</h2>
            <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f7f8f8', padding: '20px', textAlign: 'center' }}>
               <div>
                 <p style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Sign in to capture shipping tracking explicitly and write product reviews.</p>
                 <Link href="/login" style={{ display: 'inline-block', background: '#ffd814', border: '1px solid #fcd200', borderRadius: '8px', padding: '8px 40px', color: '#0f1111', fontSize: '13px', textDecoration: 'none', fontWeight: 500 }}>Sign in securely</Link>
               </div>
            </div>
         </div>

      </div>

      {/* 🏎 Amazon Horizontal Scrolling Recommendation Block */}
      <div style={{ maxWidth: '1500px', margin: '20px auto', backgroundColor: '#fff', padding: '20px' }}>
         <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '14px', marginTop: 0 }}>Customers who viewed items recently shopped for</h2>
         <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
            {allProducts.map((product: any) => (
               <Link href={`/products/${product.id}`} key={product.id} style={{ minWidth: '220px', textDecoration: 'none', color: '#0f1111', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {product.imageUrl ? (
                     <img src={product.imageUrl} style={{ width: '220px', height: '220px', objectFit: 'cover' }} />
                  ) : (
                     <div style={{ width: '220px', height: '220px', background: '#f0f0f0' }}></div>
                  )}
                  <span style={{ color: '#007185', fontSize: '14px', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>{product.title}</span>
                  <span style={{ fontSize: '18px', color: '#B12704', fontWeight: 700 }}>₹{product.price.toFixed(2)}</span>
               </Link>
            ))}
         </div>
      </div>

    </div>
  )
}
