import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== 'owner') return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  try {
    const p = await params;
    const { status } = await req.json();
    
    const updated = await prisma.order.update({
      where: { id: p.id },
      data: { status }
    });
    return NextResponse.json(updated);
  } catch(e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== 'owner') return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  try {
    const p = await params;
    
    await prisma.orderItem.deleteMany({ where: { orderId: p.id } });
    await prisma.order.delete({ where: { id: p.id } });
    
    return NextResponse.json({ success: true });
  } catch(e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
