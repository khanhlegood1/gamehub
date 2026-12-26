import { NextResponse } from 'next/server';
import { z } from 'zod';
import { playerError, resolveWriter } from '@/src/lib/player/server';
import { refuseBanned } from '@/src/lib/auth/active-user';
import { claimMark, claimDropBySlug, MarkError, SLUG_RE } from '@/src/lib/marks/server';

export const dynamic = 'force-dynamic';

const body = z.object({
    dropSlug: z.string().min(1).max(64).regex(SLUG_RE),
    code: z.string().min(6).max(12),
});

/** GET /api/marks/claim?drop=<slug> — the drop's public card (no code, no counts). */
export async function GET(request: Request) {
    const slug = new URL(request.url).searchParams.get('drop') ?? '';
    if (!SLUG_RE.test(slug)) return playerError(400, 'marks.bad_slug', 'Bad drop slug');
    const drop = await claimDropBySlug(slug).catch(() => null);
    if (!drop) return playerError(404, 'marks.not_found', 'No such drop');
    return NextResponse.json({ drop }, { headers: { 'Cache-Control': 'private, no-store' } });
}

/** POST /api/marks/claim { dropSlug, code } — signed-in players only; one mark per player per drop. */
export async function POST(request: Request) {
    const banned = await refuseBanned();
    if (banned) return banned;
    const parsed = body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return playerError(400, 'marks.code_invalid', 'Invalid claim');
    const writer = await resolveWriter(request, request.headers.get('x-player-id'));
    if (writer instanceof NextResponse) return writer;
    if (writer.kind !== 'account') return playerError(401, 'marks.sign_in', 'Sign in to claim a mark');
    try {
        const result = await claimMark(writer.playerId, parsed.data.dropSlug, parsed.data.code);
        return NextResponse.json({ ok: true, ...result }, { headers: { 'Cache-Control': 'private, no-store' } });
    } catch (error) {
        if (error instanceof MarkError) return playerError(error.status, error.code, error.code);
        console.error('mark claim failed', error);
        return playerError(500, 'marks.error', 'Internal Server Error');
    }
}
