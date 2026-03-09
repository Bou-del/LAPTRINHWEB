import { NextResponse } from 'next/server';
import prisma from '../../../../lib/db';
import { getSessionFromRequest } from '../../../../lib/auth';

async function requireAdmin() {
  const session = await getSessionFromRequest();
  if (!session || session.role !== 'ADMIN') {
    return null;
  }
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: 'Không có quyền truy cập' }, { status: 403 });
  }

  const [totalOrders, totalProducts, totalUsers, revenueData] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: 'DONE' } }),
  ]);

  return NextResponse.json({
    totalOrders,
    totalProducts,
    totalUsers,
    totalRevenue: revenueData._sum.total || 0,
  });
}
