'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Register() {
  const router = useRouter()
  // Amazon specific fields
  const [name, setName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  
  // Implicitly consumer only as requested by the Amazon UI format
  const role = 'customer' 
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== passwordConfirm) {
        return alert("Passwords must match!")
    }

    const isEmail = identifier.includes('@')
    const body: any = { password, role, name } // Schema may ignore generic 'name' currently, but passed securely
    if (isEmail) body.email = identifier
    if (!isEmail) body.phone = identifier

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    
    if (res.ok) {
      router.push('/')
      router.refresh()
    } else {
      const data = await res.json()
      alert(data.error)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Arial, sans-serif', color: '#111' }}>
      
      {/* Active Vector Logo Component */}
      <div style={{ marginTop: '30px', marginBottom: '20px' }}>
         <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: '#111' }}>
            <svg width="56" height="32" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '6px' }}>
              <path d="M50 10 C 60 -5, 70 15, 50 25 L 10 50 C 5 55, 10 60, 20 60 L 80 60 C 90 60, 95 55, 90 50 L 50 25" />
            </svg>
            <span style={{ fontFamily: 'Georgia, serif', fontSize: '32px', fontWeight: 900, margin: 0, padding: 0, lineHeight: 1, letterSpacing: '1px' }}>RECREATE</span>
            <span style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '5px', margin: 0, padding: 0, marginTop: '4px' }}>CLOSET</span>
         </Link>
      </div>

      {/* Main Registry Box */}
      <div style={{ width: '350px', border: '1px solid #ddd', borderRadius: '8px', padding: '20px 26px', boxSizing: 'border-box' }}>
        <h1 style={{ fontWeight: 400, fontSize: '28px', marginBottom: '20px', marginTop: 0 }}>Create account</h1>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontSize: '13px', fontWeight: 700, paddingBottom: '4px' }}>Your name</label>
          <input 
            type="text" 
            placeholder="First and last name"
            value={name} 
            onChange={e => setName(e.target.value)} 
            required
            style={{ padding: '6px 10px', fontSize: '13px', border: '1px solid #a6a6a6', borderRadius: '3px', marginBottom: '14px', outline: 'none', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset' }}
          />

          <label style={{ fontSize: '13px', fontWeight: 700, paddingBottom: '4px' }}>Mobile number or email</label>
          <input 
            type="text" 
            value={identifier} 
            onChange={e => setIdentifier(e.target.value)} 
            required
            style={{ padding: '6px 10px', fontSize: '13px', border: '1px solid #a6a6a6', borderRadius: '3px', marginBottom: '14px', outline: 'none', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset' }}
          />

          <label style={{ fontSize: '13px', fontWeight: 700, paddingBottom: '4px' }}>Password</label>
          <input 
            type="password" 
            placeholder="At least 6 characters"
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required
            minLength={6}
            style={{ padding: '6px 10px', fontSize: '13px', border: '1px solid #a6a6a6', borderRadius: '3px', marginBottom: '6px', outline: 'none', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset' }}
          />
          <span style={{ fontSize: '12px', color: '#111', paddingBottom: '14px', display: 'flex', alignItems: 'center' }}>
            <i style={{ fontStyle: 'italic', color: '#0066c0', paddingRight: '4px', fontWeight: 700 }}>i</i> Passwords must be at least 6 characters.
          </span>

          <label style={{ fontSize: '13px', fontWeight: 700, paddingBottom: '4px' }}>Re-enter password</label>
          <input 
            type="password" 
            value={passwordConfirm} 
            onChange={e => setPasswordConfirm(e.target.value)} 
            required
            style={{ padding: '6px 10px', fontSize: '13px', border: '1px solid #a6a6a6', borderRadius: '3px', marginBottom: '22px', outline: 'none', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset' }}
          />

          <button type="submit" style={{ 
            background: 'linear-gradient(to bottom, #f7dfa5, #f0c14b)', 
            borderColor: '#a88734 #9c7e31 #846a29', 
            borderStyle: 'solid', 
            borderWidth: '1px', 
            borderRadius: '3px', 
            color: '#111', 
            cursor: 'pointer', 
            padding: '7px 0', 
            fontSize: '13px', 
            width: '100%', 
            marginBottom: '20px',
            boxShadow: '0 1px 0 rgba(255,255,255,.4) inset'
          }}>
            Continue
          </button>
        </form>

        <p style={{ fontSize: '12px', lineHeight: 1.5, marginTop: '4px', marginBottom: '24px' }}>
           By creating an account, you agree to Recreate's <span style={{ color: '#0066c0', cursor: 'pointer' }}>Conditions of Use</span> and <span style={{ color: '#0066c0', cursor: 'pointer' }}>Privacy Notice</span>.
        </p>
        
        {/* Amazon login separator */}
        <div style={{ height: '1px', background: 'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.1) 50%, rgba(0,0,0,0))', margin: '0 -26px 16px -26px' }}></div>

        <div style={{ fontSize: '13px' }}>
          Already have an account? <Link href="/login" style={{ color: '#0066c0', textDecoration: 'none' }}>Sign in <span style={{ fontSize: '10px' }}>▶</span></Link>
        </div>
      </div>
      
      {/* Footer Buffer */}
      <div style={{ marginTop: '30px', width: '100%', borderTop: '1px solid #ddd', background: 'linear-gradient(to bottom,rgba(0,0,0,.14),rgba(0,0,0,.03) 3px,transparent)', height: '40px' }}></div>
    </div>
  )
}
