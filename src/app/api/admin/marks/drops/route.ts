import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/src/lib/admin/requireAdmin';
import { logAdminAction, getClientIP, getUserAgent } from '@/src/utils/adminLogger';
import { refuseBanned } from '@/src/lib/auth/active-user';
import { createClaimDrop, listClaimDrops, MarkError } from '@/src/lib/marks/server';

export const dynamic = 'force-dynamic';

const body = z.object({
    slug: z.string().min(1).max(64),
    title: z.string().min(1).max(200),
    emoji: z.string().max(8).optional(),
    startsAt: z.string().min(1),
    endsAt: z.string().min(1),
    maxClaims: z.number().int().positive().nullish(),
    active: z.boolean().optional(),
});

/** GET /api/admin/marks/drops — every offline mark drop with its claim count (ADMIN only). */
export async function GET() {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;
    const drops = await listClaimDrops().catch(() => null);
    if (!drops) return NextResponse.json({ error: 'unavailable' }, { status: 503 });
    return NextResponse.json({ drops }, { headers: { 'Cache-Control': 'private, no-store' } });
}

/** POST /api/admin/marks/drops — open a new offline drop (ADMIN only). */
export async function POST(request: Request) {
    const banned = await refuseBanned();
    if (banned) return banned;
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;
    const parsed = body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: 'marks.bad_slug', code: 'marks.bad_slug' }, { status: 400 });
    try {
        const drop = await createClaimDrop(admin.id, parsed.data);
        await logAdminAction({
            action: 'MARKS_DROP_CREATED',
            adminId: admin.id,
            adminEmail: admin.email || 'unknown',
            targetId: drop.slug,
            targetType: 'CLAIM_DROP',
            details: `Drop ${drop.slug} opened`,
            ipAddress: getClientIP(request),
            userAgent: getUserAgent(request),
        });
        return NextResponse.json({ drop }, { status: 201, headers: { 'Cache-Control': 'private, no-store' } });
    } catch (error) {
        if (error instanceof MarkError) return NextResponse.json({ error: error.code, code: error.code }, { status: error.status });
        console.error('mark drop create failed', error);
        return NextResponse.json({ error: 'unavailable' }, { status: 503 });
    }
}
