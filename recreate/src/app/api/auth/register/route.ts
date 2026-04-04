import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { setSession } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const { email, phone, password, role } = await req.json()
    if (!email && !phone) return NextResponse.json({ error: 'Email or phone required' }, { status: 400 })
    if (!password) return NextResponse.json({ error: 'Password required' }, { status: 400 })

    const existingUser = await prisma.user.findFirst({
        where: { OR: [ { email: email || 'NONE_EMAIL' }, { phone: phone || 'NONE_PHONE' } ] }
    })

    if (existingUser) return NextResponse.json({ error: 'User already exists' }, { status: 400 })

    const hashedPassword = await bcrypt.hash(password, 10)
    // First user created will be 'owner' automatically if we want, or role is passed. 
    // For safety, only allow explicit role if we aren't enforcing strict owner logic right now.
    const user = await prisma.user.create({
      data: { email, phone, password: hashedPassword, role: role || 'customer' }
    })

    await setSession({ id: user.id, role: user.role })
    
    return NextResponse.json({ user: { id: user.id, email: user.email, role: user.role } })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
