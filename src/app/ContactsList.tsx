'use client'

import { useState } from 'react'
import { Contact } from '@prisma/client'

export default function ContactsList({ initialContacts, agentId }: { initialContacts: Contact[], agentId: string }) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [market, setMarket] = useState('Cold')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email, market, notes })
    })

    if (res.ok) {
      const newContact = await res.json()
      setContacts([newContact, ...contacts])
      setName(''); setPhone(''); setEmail(''); setMarket('Cold'); setNotes('')
    }
    setIsSubmitting(false)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
      <div className="glass contact-card">
        <h3>Add New Contact</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', marginTop: '1rem' }}>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="text" placeholder="Phone (Optional)" value={phone} onChange={e => setPhone(e.target.value)} />
          <input type="email" placeholder="Email (Optional)" value={email} onChange={e => setEmail(e.target.value)} />
          <select value={market} onChange={e => setMarket(e.target.value)}>
            <option value="Hot">🔥 Hot Market (Ready to buy/join)</option>
            <option value="Warm">🌤️ Warm Market (Familiar, interested)</option>
            <option value="Cold">❄️ Cold Market (New lead)</option>
          </select>
          <textarea placeholder="Notes..." value={notes} onChange={e => setNotes(e.target.value)} rows={3}></textarea>
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Adding...' : 'Add Contact'}</button>
        </form>
      </div>

      <div>
        <h3 className="mb-4">Your Contacts</h3>
        <div className="grid">
          {contacts.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No contacts yet. Start building your list!</p>
          ) : (
            contacts.map(contact => (
              <div key={contact.id} className="glass contact-card">
                <div className="flex-between">
                  <h3>{contact.name}</h3>
                  <span className={`badge ${contact.market.toLowerCase()}`}>{contact.market}</span>
                </div>
                {contact.phone && <p>📞 {contact.phone}</p>}
                {contact.email && <p>✉️ {contact.email}</p>}
                {contact.notes && <p className="mt-2" style={{ fontStyle: 'italic' }}>"{contact.notes}"</p>}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
