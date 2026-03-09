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

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ products });
}

export async function POST(request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

  const data = await request.json();
  const { name, slug, description, price, stock, imageUrl, categoryId } = data;

  if (!name || !slug || !price || !categoryId) {
    return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name, slug, description: description || '',
        price, stock: stock || 0,
        imageUrl: imageUrl || `https://placehold.co/400x300?text=${encodeURIComponent(name)}`,
        categoryId,
      },
    });
    return NextResponse.json({ product });
  } catch (error) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 });
  }
}
