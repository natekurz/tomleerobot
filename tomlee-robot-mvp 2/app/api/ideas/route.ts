import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  const rows = await prisma.idea.findMany({ orderBy: { createdAt: 'desc' }, take: 20 });
  return NextResponse.json(rows);
}
