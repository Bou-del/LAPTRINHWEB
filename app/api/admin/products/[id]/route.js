import { NextResponse } from 'next/server';
import prisma from '../../../../../lib/db';
import { getSessionFromRequest } from '../../../../../lib/auth';

async function requireAdmin() {
  const session = await getSessionFromRequest();
  if (!session || session.role !== 'ADMIN') return null;
  return session;
}

export async function GET(request, { params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: { category: true },
  });

  if (!product) return NextResponse.json({ error: 'Không tìm thấy' }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PATCH(request, { params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const { id } = await params;
  const data = await request.json();
  const { name, slug, description, price, stock, imageUrl, categoryId } = data;

  try {
    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { name, slug, description, price, stock, imageUrl, categoryId },
    });
    return NextResponse.json({ product });
  } catch (error) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const { id } = await params;
  try {
    // Delete related cart items and order items first
    await prisma.cartItem.deleteMany({ where: { productId: parseInt(id) } });
    await prisma.orderItem.deleteMany({ where: { productId: parseInt(id) } });
    await prisma.product.delete({ where: { id: parseInt(id) } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Không thể xóa sản phẩm này' }, { status: 400 });
  }
}
