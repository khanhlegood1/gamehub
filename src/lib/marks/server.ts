/**
 * Dấu ấn 9K giai đoạn 1 (docs/nghiep-vu/143): stored offline marks.
 *
 * An admin opens a ClaimDrop for a real-world session; the kiosk screen shows
 * a 6-digit code rotating every 60 minutes (stored only as
 * sha256("<slug>:<code>"), like FamilyInvite). A signed-in player who was
 * there enters the code here and gets exactly one AttendanceMark per drop —
 * the unique (playerId, dropSlug) plus the idempotency key make a double tap
 * or a retry a no-op, and the mark is cosmetic only (no XP, no advantage).
 * The seasonal marks of phase 0 stay derived; this file only adds the ones
 * no table can derive.
 *
 * No auth imports: routes resolve the admin/player and pass ids in.
 */

import { randomInt } from 'node:crypto';
import { prisma } from '@/src/lib/prisma';
import { codeHashFor, nextCodeWindowEnd, normalizeCode, SLUG_RE } from './code';

export { SLUG_RE };

/** Drop slugs that would collide with the derived seasonal marks. */
const RESERVED_SLUGS = new Set(['christmas2026', 'tet2027', 'astrothere']);

export class MarkError extends Error {
    constructor(
        public code: string,
        public status: number
    ) {
        super(code);
    }
}

export interface DropInput {
    slug: string;
    title: string;
    emoji?: string;
    startsAt: string;
    endsAt: string;
    maxClaims?: number | null;
    active?: boolean;
}

export async function createClaimDrop(createdById: string, input: DropInput) {
    const slug = input.slug.trim().toLowerCase();
    const title = input.title.trim();
    const startsAt = new Date(input.startsAt);
    const endsAt = new Date(input.endsAt);
    if (!SLUG_RE.test(slug) || slug.length > 64 || RESERVED_SLUGS.has(slug)) throw new MarkError('marks.bad_slug', 400);
    if (!title || title.length > 200) throw new MarkError('marks.bad_title', 400);
    if (Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime()) || endsAt <= startsAt) throw new MarkError('marks.bad_window', 400);
    const emoji = (input.emoji ?? '').trim().slice(0, 8) || '✦';
    const maxClaims = input.maxClaims ?? null;
    if (maxClaims !== null && (!Number.isInteger(maxClaims) || maxClaims < 1)) throw new MarkError('marks.bad_cap', 400);
    const exists = await prisma.claimDrop.findUnique({ where: { slug }, select: { slug: true } }).catch(() => null);
    if (exists) throw new MarkError('marks.slug_taken', 409);
    return prisma.claimDrop.create({
        data: { slug, title, emoji, startsAt, endsAt, maxClaims, active: input.active ?? true, createdById },
    });
}

export async function listClaimDrops() {
    const rows = await prisma.claimDrop.findMany({
        orderBy: { startsAt: 'desc' },
        take: 100,
        include: { _count: { select: { marks: true } } },
    });
    return rows.map(({ _count, ...drop }) => ({ ...drop, claims: _count.marks }));
}

export async function setDropActive(slug: string, active: boolean) {
    const row = await prisma.claimDrop.findUnique({ where: { slug }, select: { slug: true } });
    if (!row) throw new MarkError('marks.not_found', 404);
    return prisma.claimDrop.update({ where: { slug }, data: { active, updatedAt: new Date() }, select: { slug: true, active: true } });
}

/**
 * A fresh code for the kiosk screen, expiring at the next hour boundary.
 * Only this response ever carries the plain code (to the admin's screen,
 * no-store). The plain form is never stored, so a second call mints another
 * code for the same window — every code stays valid until its hour ends,
 * and the screen simply keeps the one it is showing.
 */
export async function currentClaimCode(slug: string, now: Date = new Date()): Promise<{ code: string; expiresAt: Date; slug: string }> {
    const drop = await prisma.claimDrop.findUnique({ where: { slug }, select: { slug: true } });
    if (!drop) throw new MarkError('marks.not_found', 404);
    const expiresAt = nextCodeWindowEnd(now);
    for (let attempt = 0; attempt < 5; attempt++) {
        const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
        try {
            await prisma.claimCode.create({
                data: { dropSlug: slug, codeHash: codeHashFor(slug, code), expiresAt, maxUses: null },
            });
            return { code, expiresAt, slug };
        } catch {
            // codeHash collision with an earlier window's code: roll again.
        }
    }
    throw new MarkError('marks.code_error', 500);
}

export interface DropSummary {
    slug: string;
    title: string;
    emoji: string;
    startsAt: Date;
    endsAt: Date;
    active: boolean;
    state: 'upcoming' | 'live' | 'ended';
}

export async function claimDropBySlug(slug: string, now: Date = new Date()): Promise<DropSummary | null> {
    const drop = await prisma.claimDrop
        .findUnique({ where: { slug }, select: { slug: true, title: true, emoji: true, startsAt: true, endsAt: true, active: true } })
        .catch(() => null);
    if (!drop) return null;
    return { ...drop, state: !drop.active || now > drop.endsAt ? 'ended' : now < drop.startsAt ? 'upcoming' : 'live' };
}

export interface ClaimResult {
    already: boolean;
    slug: string;
    title: string;
    emoji: string;
    createdAt: Date;
}

/**
 * Claim one mark for one player. The drop row is locked inside the
 * transaction so the cap check and the conditional code consumption cannot
 * race: a code is spent only together with its mark.
 */
export async function claimMark(playerId: string, slug: string, rawCode: string, now: Date = new Date()): Promise<ClaimResult> {
    const code = normalizeCode(rawCode);
    if (!code) throw new MarkError('marks.code_invalid', 400);
    const idempotencyKey = `mark:${slug}:${playerId}`;
    try {
        return await prisma.$transaction(async (tx) => {
            const rows = await tx.$queryRaw<Array<{ slug: string; title: string; emoji: string; startsAt: Date; endsAt: Date; maxClaims: number | null; active: boolean }>>`
                SELECT "slug", "title", "emoji", "startsAt", "endsAt", "maxClaims", "active"
                FROM "ClaimDrop" WHERE "slug" = ${slug} FOR UPDATE`;
            const drop = rows[0];
            if (!drop) throw new MarkError('marks.not_found', 404);

            const existing = await tx.attendanceMark.findUnique({
                where: { playerId_dropSlug: { playerId, dropSlug: slug } },
                select: { createdAt: true },
            });
            if (existing) return { already: true, slug, title: drop.title, emoji: drop.emoji, createdAt: existing.createdAt };

            if (!drop.active) throw new MarkError('marks.inactive', 403);
            if (now < drop.startsAt) throw new MarkError('marks.not_started', 403);
            if (now > drop.endsAt) throw new MarkError('marks.ended', 403);
            if (drop.maxClaims !== null) {
                const count = await tx.attendanceMark.count({ where: { dropSlug: slug } });
                if (count >= drop.maxClaims) throw new MarkError('marks.full', 409);
            }

            const found = await tx.claimCode.findUnique({
                where: { codeHash: codeHashFor(slug, code) },
                select: { id: true, dropSlug: true, expiresAt: true, maxUses: true },
            });
            if (!found || found.dropSlug !== slug || found.expiresAt <= now) throw new MarkError('marks.code_invalid', 400);
            const spent = await tx.claimCode.updateMany({
                where: { id: found.id, ...(found.maxUses !== null ? { uses: { lt: found.maxUses } } : {}) },
                data: { uses: { increment: 1 } },
            });
            if (spent.count === 0) throw new MarkError('marks.code_used', 409);

            const mark = await tx.attendanceMark.create({
                data: { playerId, dropSlug: slug, source: 'OFFLINE_QR', idempotencyKey },
                select: { createdAt: true },
            });
            return { already: false, slug, title: drop.title, emoji: drop.emoji, createdAt: mark.createdAt };
        });
    } catch (error) {
        // Lost a race on (playerId, dropSlug): the other claim stands, and
        // its code spend rolled back with this transaction.
        const codeOf = (error as { code?: string })?.code;
        if (codeOf === 'P2002') {
            const existing = await prisma.attendanceMark.findFirst({ where: { idempotencyKey }, include: { drop: { select: { title: true, emoji: true } } } });
            if (existing) return { already: true, slug, title: existing.drop.title, emoji: existing.drop.emoji, createdAt: existing.createdAt };
        }
        throw error;
    }
}

/** Stored offline marks of these players, with their drop's display fields. */
export async function storedMarksOfPlayers(
    ids: string[],
    before: Date
): Promise<Array<{ slug: string; title: string; emoji: string; createdAt: Date }>> {
    if (ids.length === 0) return [];
    return prisma.attendanceMark
        .findMany({
            where: { playerId: { in: ids }, createdAt: { lt: before } },
            orderBy: { createdAt: 'asc' },
            select: { dropSlug: true, createdAt: true, drop: { select: { title: true, emoji: true } } },
        })
        .then((rows) => rows.map((r) => ({ slug: r.dropSlug, title: r.drop.title, emoji: r.drop.emoji, createdAt: r.createdAt })))
        .catch(() => []);
}
