import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const AlertSchema = z.object({
  userId: z.string().min(1),
  triggerType: z.enum(['prob', 'vol', 'spread']),
  threshold: z.number().min(0).max(1),
  scope: z.array(z.string()).min(1)
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = AlertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { userId, triggerType, threshold, scope } = parsed.data;
  const row = await prisma.alert.create({
    data: { userId, triggerType, threshold, scope: JSON.stringify(scope) }
  });
  return NextResponse.json(row, { status: 201 });
}
