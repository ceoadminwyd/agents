'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type Agent = { id: string; name: string }

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [uplineId, setUplineId] = useState('')
  const [error, setError] = useState('')
  const [agents, setAgents] = useState<Agent[]>([])
  const router = useRouter()

  useEffect(() => {
    if (!isLogin) {
      fetch('/api/agents')
        .then(res => res.json())
        .then(data => setAgents(data))
    }
  }, [isLogin])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: isLogin ? 'login' : 'register', email, password, name, uplineId: isLogin ? undefined : uplineId })
    })

    const data = await res.json()
    if (res.ok) {
      router.push('/')
      router.refresh()
    } else {
      setError(data.error || 'Something went wrong')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="glass contact-card">
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
      
      {error && <div style={{ color: '#ef4444', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        {!isLogin && (
          <>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
            <select value={uplineId} onChange={e => setUplineId(e.target.value)}>
              <option value="">Select your Upline / Trainer (Optional)</option>
              {agents.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </>
        )}
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" className="mt-4">{isLogin ? 'Sign In' : 'Register'}</button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '1.5rem', cursor: 'pointer', color: 'var(--primary)' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Register" : "Already have an account? Sign In"}
      </p>
    </div>
  )
}
