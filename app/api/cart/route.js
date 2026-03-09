import { NextResponse } from 'next/server';
import prisma from '../../../lib/db';
import { getSessionFromRequest } from '../../../lib/auth';

export async function GET() {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ items: [] });
  }

  const items = await prisma.cartItem.findMany({
    where: { userId: session.userId },
    include: { product: true },
  });

  return NextResponse.json({ items });
}

export async function POST(request) {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập' }, { status: 401 });
  }

  const { productId, quantity = 1 } = await request.json();

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    return NextResponse.json({ error: 'Sản phẩm không tồn tại' }, { status: 404 });
  }

  if (product.stock < quantity) {
    return NextResponse.json({ error: 'Không đủ hàng trong kho' }, { status: 400 });
  }

  // Check if item already exists in cart
  const existing = await prisma.cartItem.findFirst({
    where: { userId: session.userId, productId },
  });

  let item;
  if (existing) {
    const newQty = existing.quantity + quantity;
    if (newQty > product.stock) {
      return NextResponse.json({ error: 'Không đủ hàng trong kho' }, { status: 400 });
    }
    item = await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: newQty },
    });
  } else {
    item = await prisma.cartItem.create({
      data: { userId: session.userId, productId, quantity },
    });
  }

  return NextResponse.json({ item });
}
