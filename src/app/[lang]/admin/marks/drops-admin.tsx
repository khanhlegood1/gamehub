'use client';

/**
 * /admin/marks: create offline drops and run the kiosk screen (doc 143).
 * Admin tool, Vietnamese only like /admin/planets. The server checks
 * everything again; the plain code exists only on this screen.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QrCode from '@/src/components/qr-code';

interface Drop {
    slug: string;
    title: string;
    emoji: string;
    startsAt: string;
    endsAt: string;
    maxClaims: number | null;
    active: boolean;
    claims: number;
}

const ERROR_TEXT: Record<string, string> = {
    'marks.slug_taken': 'Mã đợt này đã được dùng. Chọn mã khác.',
    'marks.bad_slug': 'Mã đợt chỉ gồm chữ thường, số và dấu gạch ngang, tối đa 64 ký tự.',
    'marks.bad_title': 'Tên đợt trống hoặc dài quá 200 ký tự.',
    'marks.bad_window': 'Giờ kết thúc phải sau giờ bắt đầu.',
    'marks.bad_cap': 'Trần số lượng phải là số nguyên dương, hoặc để trống.',
    'marks.not_found': 'Không tìm thấy đợt này.',
    unavailable: 'Chưa lưu được (database chưa có bảng dấu ấn? Chạy migration 20261226160000).',
};

function fmt(iso: string): string {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('vi-VN');
}

export function DropsAdmin() {
    const [drops, setDrops] = useState<Drop[] | null>(null);
    const [error, setError] = useState('');
    const [slug, setSlug] = useState('');
    const [title, setTitle] = useState('');
    const [emoji, setEmoji] = useState('🎮');
    const [startsAt, setStartsAt] = useState('');
    const [endsAt, setEndsAt] = useState('');
    const [maxClaims, setMaxClaims] = useState('');
    const [busy, setBusy] = useState(false);
    const [kioskSlug, setKioskSlug] = useState<string | null>(null);
    const [kiosk, setKiosk] = useState<{ code: string; expiresAt: string } | null>(null);
    const [kioskError, setKioskError] = useState('');
    const [now, setNow] = useState(() => Date.now());
    const timerRef = useRef<number>(0);

    const load = useCallback(async () => {
        try {
            const res = await fetch('/api/admin/marks/drops', { cache: 'no-store' });
            const data = (await res.json().catch(() => null)) as { drops?: Drop[]; error?: string } | null;
            if (!res.ok || !data?.drops) {
                setError(ERROR_TEXT[data?.error ?? ''] ?? ERROR_TEXT.unavailable);
                setDrops(null);
                return;
            }
            setDrops(data.drops);
        } catch {
            setError(ERROR_TEXT.unavailable);
        }
    }, []);

    useEffect(() => {
        void load();
    }, [load]);

    const issueCode = useCallback(async (forSlug: string) => {
        setKioskError('');
        try {
            const res = await fetch(`/api/admin/marks/drops/${forSlug}/code`, { method: 'POST' });
            const data = (await res.json().catch(() => null)) as { code?: string; expiresAt?: string; error?: string } | null;
            if (!res.ok || !data?.code || !data.expiresAt) {
                setKioskError(ERROR_TEXT[data?.error ?? ''] ?? ERROR_TEXT.unavailable);
                setKiosk(null);
                return;
            }
            setKiosk({ code: data.code, expiresAt: data.expiresAt });
        } catch {
            setKioskError(ERROR_TEXT.unavailable);
            setKiosk(null);
        }
    }, []);

    // Rotate the kiosk display every 60 minutes: re-issue at each new hour.
    useEffect(() => {
        if (!kioskSlug) return;
        void issueCode(kioskSlug);
        const tick = () => {
            setNow(Date.now());
            if (kiosk && Date.now() >= new Date(kiosk.expiresAt).getTime()) void issueCode(kioskSlug);
        };
        timerRef.current = window.setInterval(tick, 15_000);
        return () => window.clearInterval(timerRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [kioskSlug, issueCode]);

    const claimUrl = useMemo(() => {
        if (!kioskSlug || typeof window === 'undefined') return '';
        return `${window.location.origin}/me/marks/claim?drop=${encodeURIComponent(kioskSlug)}`;
    }, [kioskSlug]);

    const countsDown = useMemo(() => {
        if (!kiosk) return '--:--';
        const left = Math.max(0, new Date(kiosk.expiresAt).getTime() - now);
        const mm = String(Math.floor(left / 60_000)).padStart(2, '0');
        const ss = String(Math.floor((left % 60_000) / 1000)).padStart(2, '0');
        return `${mm}:${ss}`;
    }, [kiosk, now]);

    const create = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            const res = await fetch('/api/admin/marks/drops', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slug: slug.trim().toLowerCase(),
                    title: title.trim(),
                    emoji: emoji.trim() || '✦',
                    startsAt: new Date(startsAt).toISOString(),
                    endsAt: new Date(endsAt).toISOString(),
                    maxClaims: maxClaims.trim() === '' ? null : Number(maxClaims),
                }),
            });
            const data = (await res.json().catch(() => null)) as { error?: string } | null;
            if (!res.ok) {
                setError(ERROR_TEXT[data?.error ?? ''] ?? ERROR_TEXT.unavailable);
                return;
            }
            setSlug('');
            setTitle('');
            setMaxClaims('');
            await load();
        } catch {
            setError(ERROR_TEXT.unavailable);
        } finally {
            setBusy(false);
        }
    };

    const toggle = async (drop: Drop) => {
        try {
            const res = await fetch(`/api/admin/marks/drops/${drop.slug}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ active: !drop.active }),
            });
            const data = (await res.json().catch(() => null)) as { error?: string } | null;
            if (!res.ok) {
                setError(ERROR_TEXT[data?.error ?? ''] ?? ERROR_TEXT.unavailable);
                return;
            }
            await load();
        } catch {
            setError(ERROR_TEXT.unavailable);
        }
    };

    const inputCls = 'mt-1 w-full rounded-lg border border-border_detail bg-color_sec px-3 py-2.5 text-color_text outline-none focus:border-color_text';
    const labelCls = 'text-sm font-medium text-color_text';

    return (
        <div className="mt-6">
            <form onSubmit={create} className="grid gap-4 rounded-xl border border-border_detail bg-color_sec p-4 sm:grid-cols-2">
                <label>
                    <span className={labelCls}>Mã đợt phát (slug)</span>
                    <input value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase())} required placeholder="offline-clb-2601" className={inputCls} />
                </label>
                <label>
                    <span className={labelCls}>Tên đợt (hiện cho người chơi)</span>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} placeholder="Ngày hội Game9K ở trường" className={inputCls} />
                </label>
                <label>
                    <span className={labelCls}>Biểu tượng</span>
                    <input value={emoji} onChange={(e) => setEmoji(e.target.value)} maxLength={8} className={inputCls} />
                </label>
                <label>
                    <span className={labelCls}>Trần số lượng (để trống = không trần)</span>
                    <input value={maxClaims} onChange={(e) => setMaxClaims(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" placeholder="500" className={inputCls} />
                </label>
                <label>
                    <span className={labelCls}>Bắt đầu</span>
                    <input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} required className={inputCls} />
                </label>
                <label>
                    <span className={labelCls}>Kết thúc</span>
                    <input type="datetime-local" value={endsAt} onChange={(e) => setEndsAt(e.target.value)} required className={inputCls} />
                </label>
                <div className="sm:col-span-2">
                    <button type="submit" disabled={busy} className="min-h-11 rounded-lg bg-color_text px-5 py-2.5 font-semibold text-background transition hover:opacity-90 disabled:opacity-60">
                        Tạo đợt phát
                    </button>
                </div>
            </form>

            {error && (
                <p role="alert" className="mt-4 rounded-lg border border-border_detail bg-color_sec p-3 text-sm text-color_text">
                    {error}
                </p>
            )}

            <div className="mt-6 space-y-3">
                {drops === null && !error && <p className="text-sm text-color_text_sec">Đang tải…</p>}
                {drops?.map((d) => (
                    <div key={d.slug} className="flex flex-wrap items-center gap-3 rounded-xl border border-border_detail bg-color_sec p-4">
                        <span aria-hidden="true" className="text-2xl">{d.emoji}</span>
                        <div className="min-w-0 flex-1">
                            <p className="font-semibold text-color_text">{d.title}</p>
                            <p className="text-xs text-color_text_sec">
                                <code>{d.slug}</code> · {fmt(d.startsAt)} → {fmt(d.endsAt)} · đã nhận {d.claims}
                                {d.maxClaims ? ` / ${d.maxClaims}` : ''} · {d.active ? 'đang mở' : 'đã đóng'}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => toggle(d)}
                            className="min-h-11 rounded-lg border border-border_detail px-3 py-2 text-sm text-color_text transition hover:bg-color_hover"
                        >
                            {d.active ? 'Đóng đợt' : 'Mở đợt'}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setKioskSlug(d.slug);
                                setKiosk(null);
                            }}
                            className="min-h-11 rounded-lg bg-color_text px-4 py-2 text-sm font-semibold text-background transition hover:opacity-90"
                        >
                            Màn hình quầy
                        </button>
                    </div>
                ))}
                {drops !== null && drops.length === 0 && <p className="text-sm text-color_text_sec">Chưa có đợt phát nào. Tạo đợt đầu tiên ở biểu mẫu trên.</p>}
            </div>

            {kioskSlug && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center text-neutral-900">
                        <p className="text-lg font-bold">Nhận Dấu ấn 9K</p>
                        <p className="mt-1 text-sm text-neutral-600">Quét mã dưới đây, rồi nhập 6 số đang hiện.</p>
                        {kioskError ? (
                            <p className="mt-6 text-red-600">{kioskError}</p>
                        ) : kiosk ? (
                            <>
                                <div className="mt-4 flex justify-center">
                                    <QrCode value={claimUrl} size={240} label="Mã QR nhận dấu ấn 9K" />
                                </div>
                                <p className="mt-4 text-5xl font-extrabold tracking-[0.3em]">{kiosk.code}</p>
                                <p className="mt-3 text-sm text-neutral-600">
                                    Mã đổi sau <span className="font-semibold text-neutral-900">{countsDown}</span>
                                </p>
                            </>
                        ) : (
                            <p className="mt-6 text-neutral-600">Đang cấp mã…</p>
                        )}
                        <button
                            type="button"
                            onClick={() => {
                                setKioskSlug(null);
                                setKiosk(null);
                            }}
                            className="mt-6 min-h-11 rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold transition hover:bg-neutral-100"
                        >
                            Đóng màn hình quầy
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
