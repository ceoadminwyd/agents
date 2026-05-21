import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Telegram sends data in 'message'
    if (data.message && data.message.text) {
      const text = data.message.text
      const telegramId = data.message.from.id.toString()
      const chatId = data.message.chat.id

      // Handle /start <agent_id>
      if (text.startsWith('/start ')) {
        const agentId = text.split(' ')[1]
        
        // Link telegramId to agent
        try {
          await prisma.agent.update({
            where: { id: agentId },
            data: { telegramId }
          })
          await sendTelegramMessage(chatId, '✅ Your Telegram has been linked to your AgentConnect account! You can now add contacts by typing:\n\n/add [Name] - [Phone] - [Hot/Warm/Cold]')
        } catch (e) {
          await sendTelegramMessage(chatId, '❌ Invalid Agent ID or it is already linked.')
        }
        return NextResponse.json({ success: true })
      }

      // Handle /add Name - Phone - Market
      if (text.startsWith('/add ')) {
        const agent = await prisma.agent.findUnique({ where: { telegramId } })
        if (!agent) {
          await sendTelegramMessage(chatId, '❌ You are not linked to any AgentConnect account. Please use /start [your_agent_id] first.')
          return NextResponse.json({ success: true })
        }

        const payload = text.replace('/add ', '').trim()
        const parts = payload.split('-').map((p: string) => p.trim())
        
        const name = parts[0] || 'Unknown'
        const phone = parts.length > 1 ? parts[1] : null
        let market = 'Cold'
        
        if (parts.length > 2) {
          const m = parts[2].toLowerCase()
          if (m.includes('hot')) market = 'Hot'
          else if (m.includes('warm')) market = 'Warm'
        }

        await prisma.contact.create({
          data: {
            name,
            phone,
            market,
            agentId: agent.id,
            notes: 'Added via Telegram Bot'
          }
        })

        await sendTelegramMessage(chatId, `🎉 Contact added!\nName: ${name}\nMarket: ${market}`)
        return NextResponse.json({ success: true })
      }
      
      // Default fallback
      await sendTelegramMessage(chatId, '🤖 Welcome to AgentConnect Bot.\nUse /add [Name] - [Phone] - [Market] to add a contact.')
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

async function sendTelegramMessage(chatId: string, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  if (!token) {
    console.warn('TELEGRAM_BOT_TOKEN is not set')
    return
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text })
  })
}
