import { NextResponse } from 'next/server';
import prisma from '../../../../lib/db';
import { getSessionFromRequest } from '../../../../lib/auth';

export async function PATCH(request, { params }) {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;
  const { quantity } = await request.json();

  const item = await prisma.cartItem.findFirst({
    where: { id: parseInt(id), userId: session.userId },
  });

  if (!item) {
    return NextResponse.json({ error: 'Không tìm thấy' }, { status: 404 });
  }

  const updated = await prisma.cartItem.update({
    where: { id: parseInt(id) },
    data: { quantity },
  });

  return NextResponse.json({ item: updated });
}

export async function DELETE(request, { params }) {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;

  const item = await prisma.cartItem.findFirst({
    where: { id: parseInt(id), userId: session.userId },
  });

  if (!item) {
    return NextResponse.json({ error: 'Không tìm thấy' }, { status: 404 });
  }

  await prisma.cartItem.delete({ where: { id: parseInt(id) } });

  return NextResponse.json({ success: true });
}
