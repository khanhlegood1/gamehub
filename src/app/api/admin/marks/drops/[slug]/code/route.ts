import { NextResponse } from 'next/server';
import { requireAdmin } from '@/src/lib/admin/requireAdmin';
import { refuseBanned } from '@/src/lib/auth/active-user';
import { currentClaimCode, MarkError } from '@/src/lib/marks/server';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/marks/drops/[slug]/code — mint the kiosk code for the
 * current hour window (ADMIN only). The plain code exists only in this
 * response, on the staff screen; the database holds its hash.
 */
export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const banned = await refuseBanned();
    if (banned) return banned;
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;
    try {
        const issued = await currentClaimCode((await params).slug);
        return NextResponse.json(issued, { headers: { 'Cache-Control': 'private, no-store' } });
    } catch (error) {
        if (error instanceof MarkError) return NextResponse.json({ error: error.code, code: error.code }, { status: error.status });
        console.error('mark code issue failed', error);
        return NextResponse.json({ error: 'unavailable' }, { status: 503 });
    }
}
