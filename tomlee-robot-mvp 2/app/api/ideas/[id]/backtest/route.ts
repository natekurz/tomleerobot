import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

type Params = { params: { id: string } };

export async function GET(_: Request, { params }: Params) {
  const idea = await prisma.idea.findUnique({ where: { id: params.id } });
  if (!idea) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  // In a real system, map idea -> signal and return its backtest. For MVP, return the latest backtest.
  const bt = await prisma.backtest.findFirst({ orderBy: { id: 'desc' } });
  return NextResponse.json(bt);
}
