import { NextResponse } from 'next/server';
import prisma from '../../../../lib/db';

export async function GET(request, { params }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) {
    return NextResponse.json({ error: 'Không tìm thấy sản phẩm' }, { status: 404 });
  }

  return NextResponse.json({ product });
}
