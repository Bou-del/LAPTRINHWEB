import { NextResponse } from 'next/server';
import prisma from '../../../../lib/db';
import { getSessionFromRequest } from '../../../../lib/auth';

export async function GET() {
  const session = await getSessionFromRequest();
  if (!session) {
    return NextResponse.json({ user: null });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, name: true, email: true, role: true },
  });

  return NextResponse.json({ user });
}
