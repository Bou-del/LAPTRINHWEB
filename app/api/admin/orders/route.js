import { NextResponse } from 'next/server';
import prisma from '../../../../lib/db';
import { getSessionFromRequest } from '../../../../lib/auth';

async function requireAdmin() {
  const session = await getSessionFromRequest();
  if (!session || session.role !== 'ADMIN') return null;
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const orders = await prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      orderItems: { include: { product: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ orders });
}
