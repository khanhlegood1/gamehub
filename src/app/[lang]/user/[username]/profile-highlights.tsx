'use client';

/**
 * B1 · Public highlights: level, longest streak, games played and up to 3
 * pinned records. Never play time or skill scores (D3).
 */

import Link from '@/src/components/locale-link';
import { useLanguage } from '@/src/context/languageContext';
import type { ProfileHighlights as Highlights } from '@/src/lib/player/pins';
import { levelTitleKey } from '@/src/lib/gamification/rules';
import { playPath } from '@/src/data/play-path';
import { MarkStamp } from '@/src/components/marks/mark-stamp';
import type { AttendanceMark } from '@/src/lib/marks/marks';

export function ProfileHighlights({ data, commonMarks = [] }: { data: Highlights; commonMarks?: AttendanceMark[] }) {
    const { t, locale } = useLanguage();
    if (data.gamesPlayed === 0 && data.pins.length === 0 && data.marks.length === 0) return null;
    const nf = (n: number) => n.toLocaleString(locale);
    return (
        <section aria-labelledby="profile-highlights" className="mb-8 rounded-xl border border-border_detail bg-color_sec p-4 shadow-lg sm:p-6">
            <h2 id="profile-highlights" className="text-lg font-semibold text-color_text">{t('profile.highlights')}</h2>
            <dl className="mt-3 grid grid-cols-3 gap-3">
                {[
                    [nf(data.level), `${t('profile.level')} · ${t(levelTitleKey(data.level))}`],
                    [nf(data.longestStreak), t('profile.longestStreak')],
                    [nf(data.gamesPlayed), t('profile.gamesPlayed')],
                ].map(([value, label]) => (
                    <div key={label} className="flex flex-col-reverse rounded-lg border border-border_detail p-3">
                        <dt className="text-xs text-color_text_sec">{label}</dt>
                        <dd className="text-2xl font-bold tabular-nums text-color_text">{value}</dd>
                    </div>
                ))}
            </dl>
            {data.pins.length > 0 ? (
                <>
                    <h3 className="mt-4 text-sm font-semibold text-color_text">{t('profile.pinned')}</h3>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-3">
                        {data.pins.map((p) => (
                            <li key={p.gameSlug}>
                                <Link href={`${playPath(p.gameSlug)}`} className="block rounded-lg border border-border_detail p-3 hover:bg-color_hover">
                                    <span className="block truncate text-sm font-medium text-color_text">{p.title}</span>
                                    <span className="mt-1 block text-xl font-bold tabular-nums text-color_text">{t('profile.points', { n: nf(p.score) })}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </>
            ) : null}
            {data.marks.length > 0 ? (
                <>
                    <h3 className="mt-4 text-sm font-semibold text-color_text">{t('marks.title')}</h3>
                    <ul className="mt-2 flex flex-wrap gap-3">
                        {data.marks.map((m) => (
                            <li key={m.id} className="w-20 sm:w-24">
                                <MarkStamp mark={m} />
                            </li>
                        ))}
                    </ul>
                </>
            ) : null}
            {commonMarks.length > 0 ? (
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/40">
                    <span className="flex shrink-0 gap-2" aria-hidden="true">
                        {commonMarks.map((m) => (
                            <span key={m.id} className="w-11">
                                <MarkStamp mark={m} />
                            </span>
                        ))}
                    </span>
                    <p className="text-sm text-color_text">{t('marks.common', { n: commonMarks.length })}</p>
                </div>
            ) : null}
        </section>
    );
}
