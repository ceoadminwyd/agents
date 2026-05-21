'use client'

import { useRouter } from 'next/navigation'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' })
    })
    router.push('/login')
    router.refresh()
  }

  return (
    <button onClick={handleLogout} style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
      Logout
    </button>
  )
}
