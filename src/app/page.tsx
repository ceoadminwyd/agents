import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import ContactsList from './ContactsList'
import LogoutButton from './LogoutButton'
import DownlinesList from './DownlinesList'

export default async function Dashboard() {
  const session = await getSession()
  if (!session) {
    redirect('/login')
  }

  const agent = await prisma.agent.findUnique({
    where: { id: session.userId },
    include: {
      contacts: {
        orderBy: { createdAt: 'desc' }
      },
      downlines: {
        include: {
          contacts: {
            orderBy: { createdAt: 'desc' }
          }
        }
      }
    }
  })

  if (!agent) {
    redirect('/login')
  }

  return (
    <div>
      <div className="glass flex-between mb-8" style={{ padding: '1.5rem', alignItems: 'center' }}>
        <div>
          <h2>Welcome, {agent.name}</h2>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
            <strong>Your Upline Status:</strong> {agent.downlines.length > 0 ? `You have ${agent.downlines.length} agents in your downline.` : 'No downline agents currently.'}
          </p>
        </div>
        <LogoutButton />
      </div>

      {/* Downlines Section */}
      {agent.downlines.length > 0 && (
        <DownlinesList downlines={agent.downlines} />
      )}

      {/* Agent's Own Contacts */}
      <h2 className="mb-4" style={{ color: 'var(--primary)' }}>Your Personal Contacts</h2>
      <ContactsList initialContacts={agent.contacts} agentId={agent.id} />
    </div>
  )
}
