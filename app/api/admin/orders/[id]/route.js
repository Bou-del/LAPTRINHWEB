import { NextResponse } from 'next/server';
import prisma from '../../../../../lib/db';
import { getSessionFromRequest } from '../../../../../lib/auth';

async function requireAdmin() {
  const session = await getSessionFromRequest();
  if (!session || session.role !== 'ADMIN') return null;
  return session;
}

export async function PATCH(request, { params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const { id } = await params;
  const { status } = await request.json();

  const validStatuses = ['PENDING', 'DONE', 'CANCELLED'];
  if (!validStatuses.includes(status)) {
    return NextResponse.json({ error: 'Trạng thái không hợp lệ' }, { status: 400 });
  }

  const order = await prisma.order.update({
    where: { id: parseInt(id) },
    data: { status },
  });

  return NextResponse.json({ order });
}
