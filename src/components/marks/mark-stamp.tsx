'use client';

/**
 * Dấu ấn 9K (doc 143): a rubber stamp in a ring, a little crooked — the same
 * object the year passport presses on its Trip page, now with the event's
 * picture in it. Earned stamps wear their ink colour; a not-yet-earned one
 * is dashed and grey, showing how far it still is.
 *
 * Sizes are `cqw` against this component's own width (the wrapper is a
 * container), so the stamp can sit in the passport grid and in a profile
 * strip without either place measuring pixels.
 */

import { useLanguage } from '@/src/context/languageContext';
import { MARK_META, type AttendanceMark, type MarkId } from '@/src/lib/marks/marks';

export function MarkStamp({ mark }: { mark: AttendanceMark }) {
    const { t } = useLanguage();
    const meta = MARK_META[mark.id as MarkId];
    const ink = mark.earned ? (mark.color ?? meta?.color ?? '#92400e') : '#a08b74';
    const emoji = mark.emoji ?? meta?.emoji ?? '✦';
    const tilt = meta?.tilt ?? -3;
    return (
        <span className="block w-full [container-type:inline-size]">
            <span
                className="flex aspect-square w-full flex-col items-center justify-center rounded-full p-[9cqw] text-center"
                style={{
                    color: ink,
                    border: `3px ${mark.earned ? 'double' : 'dashed'} ${ink}`,
                    transform: `rotate(${tilt}deg)`,
                    background: mark.earned ? 'rgb(255 253 248 / 0.55)' : 'rgb(255 255 255 / 0.3)',
                }}
            >
                <span aria-hidden="true" className="leading-none" style={{ fontSize: 'clamp(18px, 24cqw, 34px)', filter: mark.earned ? undefined : 'grayscale(1)', opacity: mark.earned ? 1 : 0.55 }}>
                    {emoji}
                </span>
                <span className="mt-[3cqw] font-extrabold leading-tight" style={{ fontSize: 'clamp(10px, 10cqw, 13px)' }}>
                    {mark.title ?? (meta ? t(meta.nameKey) : mark.id)}
                </span>
                <span className="mt-[2cqw] font-semibold leading-tight tabular-nums" style={{ fontSize: 'clamp(10px, 9cqw, 12px)' }}>
                    {mark.earned ? '✓' : `${mark.value}/${mark.target}`}
                </span>
            </span>
        </span>
    );
}
