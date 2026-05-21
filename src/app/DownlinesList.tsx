'use client'

import { useState } from 'react'

type Contact = { id: string, name: string, phone: string | null, email: string | null, market: string }
type Agent = { id: string, name: string, contacts: Contact[] }

export default function DownlinesList({ downlines }: { downlines: Agent[] }) {
  const [filter, setFilter] = useState('All')

  return (
    <div className="mb-8">
      <div className="flex-between mb-4">
        <h2 style={{ color: 'var(--primary)' }}>Your Downline's Contacts</h2>
        <select 
          value={filter} 
          onChange={e => setFilter(e.target.value)} 
          style={{ width: 'auto', marginBottom: 0, padding: '8px 16px' }}
        >
          <option value="All">All Markets</option>
          <option value="Hot">🔥 Hot Market</option>
          <option value="Warm">🌤️ Warm Market</option>
          <option value="Cold">❄️ Cold Market</option>
        </select>
      </div>
      
      {downlines.map(downline => {
        const filteredContacts = filter === 'All' 
          ? downline.contacts 
          : downline.contacts.filter(c => c.market === filter)

        return (
          <div key={downline.id} className="glass mb-4" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
              Agent: {downline.name} ({filteredContacts.length} contacts)
            </h3>
            <div className="grid">
              {filteredContacts.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No contacts match this filter.</p>
              ) : (
                filteredContacts.map(contact => (
                  <div key={contact.id} className="contact-card" style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                    <div className="flex-between">
                      <h4>{contact.name}</h4>
                      <span className={`badge ${contact.market.toLowerCase()}`}>{contact.market}</span>
                    </div>
                    {contact.phone && <p>📞 {contact.phone}</p>}
                    {contact.email && <p>✉️ {contact.email}</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
