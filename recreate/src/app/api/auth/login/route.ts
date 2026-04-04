import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { setSession } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const { email, phone, password } = await req.json()
    const user = await prisma.user.findFirst({
        where: email ? { email } : { phone }
    })
    
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 400 })
    
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return NextResponse.json({ error: 'Invalid password' }, { status: 400 })

    await setSession({ id: user.id, role: user.role })
    
    return NextResponse.json({ user: { id: user.id, email: user.email, role: user.role } })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
