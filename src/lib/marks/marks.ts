/**
 * Dấu ấn 9K (docs/nghiep-vu/143-dau-an-theo-mau-poap.md) — giai đoạn 0: không migration.
 *
 * A "mark" is the internal, pattern-only equivalent of a POAP drop: proof that
 * this player took part in (and finished) a dated event. Phase 0 stores
 * nothing — every mark is recomputed from rows that already exist (daily
 * challenge days of a seasonal event, astronomy attendances), exactly like
 * the data badges in `src/lib/player/badges.ts`. If the data does not support
 * the mark, it cannot show as earned. Cosmetic only: a mark gives no XP, no
 * advantage, cannot be traded, and — per hard rule A3 — is not a token.
 *
 * The offline QR claim (ClaimDrop / ClaimCode) arrives in a later phase; the
 * shape stays the same, only the source changes.
 */

import type { TranslationKey } from '@/src/constants/translations';

export type MarkId = 'christmas2026' | 'tet2027' | 'astroThere';

export interface AttendanceMark {
    /** Derived marks use their badge id; stored offline marks use the drop slug. */
    id: string;
    /** Progress: challenge days done (seasonal) or attendances (astronomy). */
    value: number;
    /** What earns the mark: badgeDays of the event, or 1 attendance. */
    target: number;
    earned: boolean;
    /** Stored offline drops carry their own display name/picture (phase 1). */
    title?: string;
    emoji?: string;
    color?: string;
}

export interface MarkMeta {
    emoji: string;
    /** Stamp ink, as a hex colour (inline style: this file is outside Tailwind's scan list). */
    color: string;
    /** Slight crookedness, degrees — like a real rubber stamp. */
    tilt: number;
    nameKey: TranslationKey;
    descKey: TranslationKey;
}

export const MARK_META: Record<MarkId, MarkMeta> = {
    christmas2026: { emoji: '🎄', color: '#b91c1c', tilt: -4, nameKey: 'badge.christmas2026.name', descKey: 'badge.christmas2026.desc' },
    tet2027: { emoji: '🌸', color: '#c2410c', tilt: 3, nameKey: 'badge.tet2027.name', descKey: 'badge.tet2027.desc' },
    astroThere: { emoji: '🔭', color: '#1d4ed8', tilt: 5, nameKey: 'badge.astroThere.name', descKey: 'badge.astroThere.desc' },
};

/**
 * The passport year an event day belongs to: the passport opens 25/12 and is
 * celebrated through Tết (20/2), so a January/February event belongs to the
 * previous year's book.
 */
export function passportYearForStart(startDay: string): number {
    const year = Number(startDay.slice(0, 4));
    const month = startDay.slice(5, 7);
    return month === '01' || month === '02' ? year - 1 : year;
}

/**
 * Does an event starting on `startDay` get a page in this year's passport?
 * Every event that had started by the end of this book's season — a stamp
 * once pressed stays in later books — plus the next year's Tết-season opener
 * as the waiting stamp (the 2026 book is shown off through Tết 2027, to 20/2).
 */
export function markInPassportYear(startDay: string, year: number): boolean {
    const startYear = Number(startDay.slice(0, 4));
    if (startYear <= year) return true;
    return startYear === year + 1 && startDay <= `${year + 1}-02-20`;
}

/** Marks earned in both lists, in the first list's order (profile "common marks"). */
export function commonMarks(a: readonly AttendanceMark[], b: readonly AttendanceMark[]): AttendanceMark[] {
    const inB = new Set(b.filter((m) => m.earned).map((m) => m.id));
    return a.filter((m) => m.earned && inB.has(m.id));
}
