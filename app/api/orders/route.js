import { NextResponse } from 'next/server';
import prisma from '../../../lib/db';
import { getSessionFromRequest } from '../../../lib/auth';

export async function GET() {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập' }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.userId },
    include: { orderItems: { include: { product: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ orders });
}

export async function POST(request) {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập' }, { status: 401 });
  }

  const { shippingName, shippingPhone, shippingAddress, note } = await request.json();

  if (!shippingName || !shippingPhone || !shippingAddress) {
    return NextResponse.json({ error: 'Vui lòng cung cấp đầy đủ thông tin giao hàng' }, { status: 400 });
  }

  // Get cart items
  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.userId },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    return NextResponse.json({ error: 'Giỏ hàng trống' }, { status: 400 });
  }

  const total = cartItems.reduce((s, item) => s + item.product.price * item.quantity, 0);

  // Create order
  const order = await prisma.order.create({
    data: {
      userId: session.userId,
      shippingName,
      shippingPhone,
      shippingAddress,
      note: note || '',
      total,
      status: 'PENDING',
      orderItems: {
        create: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
        })),
      },
    },
    include: { orderItems: true },
  });

  // Clear cart
  await prisma.cartItem.deleteMany({ where: { userId: session.userId } });

  return NextResponse.json({ order });
}
