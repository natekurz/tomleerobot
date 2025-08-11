import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const horizon = searchParams.get('horizon') ?? '1d';
  const rows = await prisma.prediction.findMany({
    where: { horizon },
    orderBy: { createdAt: 'desc' },
    take: 50
  });
  return NextResponse.json({ horizon, data: rows });
}
