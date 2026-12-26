/**
 * Dấu ấn 9K giai đoạn 1 (docs/nghiep-vu/143): the kiosk claim code, pure half.
 *
 * Server-only (node:crypto): the plain 6-digit code exists only on the staff
 * screen; the database holds sha256("<slug>:<code>") under a unique index,
 * exactly like the family invite codes. Codes rotate every 60 minutes — each
 * one expires at the next UTC hour boundary — so a photographed code is dead
 * within the hour, while everyone present in that hour can use the same one
 * (one mark per player per drop is what stops farming, not single-use codes).
 */

import { createHash } from 'node:crypto';

/** Drop slugs are typed by staff and scanned from QR: short, lowercase, url-safe. */
export const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;

/** The stored form of a claim code. The plain code never touches the database or logs. */
export function codeHashFor(dropSlug: string, code: string): string {
    return createHash('sha256').update(`${dropSlug}:${code}`, 'utf8').digest('hex');
}

/** End of the current 60-minute kiosk window (next UTC hour boundary). */
export function nextCodeWindowEnd(now: Date = new Date()): Date {
    const end = new Date(now);
    end.setUTCMinutes(0, 0, 0);
    end.setUTCHours(end.getUTCHours() + 1);
    return end;
}

/** Player input may carry spaces or dashes from the kiosk display. */
export function normalizeCode(raw: string): string | null {
    const digits = raw.replace(/\D/g, '');
    return /^\d{6}$/.test(digits) ? digits : null;
}
