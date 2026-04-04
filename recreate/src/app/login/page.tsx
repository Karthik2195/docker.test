'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
  const router = useRouter()
  // Amazon uses a universal identifier entry
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const isEmail = identifier.includes('@')
    const body = isEmail ? { email: identifier, password } : { phone: identifier, password }
    
    const res = await fetch('/api/auth/login', {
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
      
      {/* Amazon Isolated Logo Header */}
      <div style={{ marginTop: '20px', marginBottom: '16px' }}>
        <Link href="/">
          <img src="/logo.png?v=7" alt="Recreate Logo" style={{ width: '150px', height: 'auto', objectFit: 'contain' }} />
        </Link>
      </div>

      {/* Main Authentication Box */}
      <div style={{ width: '350px', border: '1px solid #ddd', borderRadius: '8px', padding: '20px 26px', boxSizing: 'border-box' }}>
        <h1 style={{ fontWeight: 400, fontSize: '28px', marginBottom: '16px', marginTop: 0 }}>Sign in</h1>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ fontSize: '13px', fontWeight: 700, paddingBottom: '4px' }}>Email or mobile phone number</label>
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
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required
            style={{ padding: '6px 10px', fontSize: '13px', border: '1px solid #a6a6a6', borderRadius: '3px', marginBottom: '18px', outline: 'none', boxShadow: '0 1px 0 rgba(255,255,255,.5) inset' }}
          />

          <button className="auth-btn-yellow" type="submit" style={{ 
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
            marginBottom: '18px',
            boxShadow: '0 1px 0 rgba(255,255,255,.4) inset'
          }}>
            Continue
          </button>
        </form>

        <p style={{ fontSize: '12px', lineHeight: 1.5, marginTop: '4px', marginBottom: '22px' }}>
          By continuing, you agree to Recreate's <span style={{ color: '#0066c0', cursor: 'pointer' }}>Conditions of Use</span> and <span style={{ color: '#0066c0', cursor: 'pointer' }}>Privacy Notice</span>.
        </p>
        
        <div style={{ display: 'flex', alignItems: 'center', margin: '4px 0 20px 0' }}>
          <span style={{ borderLeft: '4px solid transparent', borderTop: '4px solid #666', borderRight: '4px solid transparent', display: 'inline-block', marginRight: '4px', marginTop: '2px' }}></span>
          <span style={{ color: '#0066c0', fontSize: '13px', cursor: 'pointer' }}>Need help?</span>
        </div>
      </div>

      {/* New to Amazon Divider */}
      <div style={{ display: 'flex', alignItems: 'center', width: '350px', marginTop: '22px', marginBottom: '14px' }}>
        <div style={{ flexGrow: 1, height: '1px', backgroundColor: '#e7e7e7' }}></div>
        <div style={{ fontSize: '12px', color: '#767676', backgroundColor: '#fff', padding: '0 8px' }}>New to Recreate?</div>
        <div style={{ flexGrow: 1, height: '1px', backgroundColor: '#e7e7e7' }}></div>
      </div>

      <Link href="/register" style={{ width: '350px', textDecoration: 'none' }}>
        <button style={{ 
            background: 'linear-gradient(to bottom, #f7f8fa, #e7e9ec)', 
            borderColor: '#adb1b8 #a2a6ac #8d9096', 
            borderStyle: 'solid', 
            borderWidth: '1px', 
            borderRadius: '3px', 
            color: '#111', 
            cursor: 'pointer', 
            padding: '7px 0', 
            fontSize: '13px', 
            width: '100%',
            boxShadow: '0 1px 0 rgba(255,255,255,.6) inset'
          }}>
          Create your Recreate account
        </button>
      </Link>
      
      {/* Footer Buffer */}
      <div style={{ marginTop: '30px', width: '100%', borderTop: '1px solid #ddd', background: 'linear-gradient(to bottom,rgba(0,0,0,.14),rgba(0,0,0,.03) 3px,transparent)', height: '40px' }}></div>
    </div>
  )
}
