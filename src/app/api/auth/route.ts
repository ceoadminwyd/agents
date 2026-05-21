import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { login, logout } from '@/lib/auth'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { action, email, password, name, uplineId } = await request.json()

    if (action === 'register') {
      const existingUser = await prisma.agent.findUnique({ where: { email } })
      if (existingUser) {
        return NextResponse.json({ error: 'User already exists' }, { status: 400 })
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      const user = await prisma.agent.create({
        data: {
          email,
          password: hashedPassword,
          name,
          ...(uplineId ? { uplineId } : {})
        }
      })
      await login(user.id)
      return NextResponse.json({ success: true })
    }

    if (action === 'login') {
      const user = await prisma.agent.findUnique({ where: { email } })
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
      }

      const isValid = await bcrypt.compare(password, user.password)
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
      }

      await login(user.id)
      return NextResponse.json({ success: true })
    }

    if (action === 'logout') {
      await logout()
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
