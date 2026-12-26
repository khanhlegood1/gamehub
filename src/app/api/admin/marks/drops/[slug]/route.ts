import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/src/lib/admin/requireAdmin';
import { refuseBanned } from '@/src/lib/auth/active-user';
import { setDropActive, MarkError } from '@/src/lib/marks/server';

export const dynamic = 'force-dynamic';

const body = z.object({ active: z.boolean() });

/** PATCH /api/admin/marks/drops/[slug] { active } — open or close a drop (ADMIN only). */
export async function PATCH(request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const banned = await refuseBanned();
    if (banned) return banned;
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;
    const parsed = body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: 'marks.bad_slug', code: 'marks.bad_slug' }, { status: 400 });
    try {
        const drop = await setDropActive((await params).slug, parsed.data.active);
        return NextResponse.json({ drop }, { headers: { 'Cache-Control': 'private, no-store' } });
    } catch (error) {
        if (error instanceof MarkError) return NextResponse.json({ error: error.code, code: error.code }, { status: error.status });
        console.error('mark drop patch failed', error);
        return NextResponse.json({ error: 'unavailable' }, { status: 503 });
    }
}
