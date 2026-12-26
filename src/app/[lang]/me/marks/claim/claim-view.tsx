'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/src/context/languageContext';
import { useOptionalPlayer } from '@/src/context/playerContext';
import { authHeaders } from '@/src/lib/player/sync';
import { MarkStamp } from '@/src/components/marks/mark-stamp';

type Status = 'idle' | 'loading' | 'done' | 'already' | 'error';
type DropCard = { slug: string; title: string; emoji: string; state: 'upcoming' | 'live' | 'ended' };

function parseDropFromQr(text: string): { drop: string; claimUrl?: string } | null {
    const trimmed = text.trim();
    try {
        const url = new URL(trimmed);
        const drop = url.searchParams.get('drop');
        if (drop && /^[a-z0-9][a-z0-9-]*$/.test(drop)) return { drop, claimUrl: trimmed };
        return null;
    } catch {
        return /^[a-z0-9][a-z0-9-]*$/.test(trimmed) ? { drop: trimmed } : null;
    }
}

export function ClaimView({ initialDrop }: { initialDrop: string }) {
    const { t } = useLanguage();
    const player = useOptionalPlayer();
    const identity = player?.identity ?? null;
    const [dropSlug, setDropSlug] = useState(initialDrop);
    const [card, setCard] = useState<DropCard | null>(null);
    const [code, setCode] = useState('');
    const [status, setStatus] = useState<Status>('idle');
    const [errorKey, setErrorKey] = useState('errorGeneric');
    const [cameraNote, setCameraNote] = useState(false);
    const [result, setResult] = useState<{ title: string; emoji: string; slug: string } | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const rafRef = useRef<number>(0);

    const stopCamera = useCallback(() => {
        cancelAnimationFrame(rafRef.current);
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
    }, []);

    const loadCard = useCallback(
        async (slug: string) => {
            if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) return;
            try {
                const res = await fetch(`/api/marks/claim?drop=${encodeURIComponent(slug)}`, { cache: 'no-store' });
                const data = (await res.json().catch(() => null)) as { drop?: DropCard } | null;
                if (res.ok && data?.drop) setCard(data.drop);
            } catch {
                // The claim POST explains itself; the card is a nicety.
            }
        },
        []
    );

    useEffect(() => {
        if (initialDrop) void loadCard(initialDrop);
    }, [initialDrop, loadCard]);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const jsQR = (await import('jsqr')).default;
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' },
                    audio: false,
                });
                if (cancelled) {
                    stream.getTracks().forEach((track) => track.stop());
                    return;
                }
                streamRef.current = stream;
                const video = videoRef.current;
                if (!video) return;
                video.srcObject = stream;
                await video.play().catch(() => undefined);
                const canvas = document.createElement('canvas');
                const tick = () => {
                    if (video.readyState >= 2 && video.videoWidth > 0) {
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
                        const ctx = canvas.getContext('2d', { willReadFrequently: true });
                        ctx?.drawImage(video, 0, 0);
                        try {
                            const image = ctx?.getImageData(0, 0, canvas.width, canvas.height);
                            if (image) {
                                const hit = jsQR(image.data, image.width, image.height);
                                if (hit?.data) {
                                    const parsed = parseDropFromQr(hit.data);
                                    if (parsed) {
                                        setDropSlug(parsed.drop);
                                        void loadCard(parsed.drop);
                                        setCameraNote(false);
                                        stopCamera();
                                        return;
                                    }
                                }
                            }
                        } catch {
                            // A frame in motion can error; keep scanning.
                        }
                    }
                    rafRef.current = requestAnimationFrame(tick);
                };
                rafRef.current = requestAnimationFrame(tick);
            } catch {
                if (!cancelled) setCameraNote(true);
            }
        })();
        return () => {
            cancelled = true;
            stopCamera();
        };
    }, [loadCard, stopCamera]);

    useEffect(() => () => stopCamera(), [stopCamera]);

    const submit = async () => {
        setStatus('loading');
        setErrorKey('errorGeneric');
        try {
            const res = await fetch('/api/marks/claim', {
                method: 'POST',
                headers: { ...(identity ? authHeaders(identity) : {}), 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ dropSlug: dropSlug.trim(), code: code.replace(/\D/g, '') }),
            });
            const data = (await res.json().catch(() => null)) as { ok?: boolean; already?: boolean; title?: string; emoji?: string; slug?: string; code?: string } | null;
            if (res.ok && data?.ok) {
                setResult({ title: data.title ?? '', emoji: data.emoji ?? '✦', slug: data.slug ?? dropSlug.trim() });
                setStatus(data.already ? 'already' : 'done');
                return;
            }
            const raw = typeof data?.code === 'string' ? data.code : '';
            setErrorKey(raw.startsWith('marks.') ? raw.slice('marks.'.length) : 'errorGeneric');
            setStatus('error');
        } catch {
            setErrorKey('errorGeneric');
            setStatus('error');
        }
    };

    const errorText = (key: string) => {
        const known = ['code_invalid', 'code_used', 'full', 'ended', 'not_started', 'inactive', 'not_found', 'sign_in'];
        if (key === 'sign_in') return t('marks.signInNeeded');
        return known.includes(key) ? t(`marks.${key}` as Parameters<typeof t>[0]) : t('marks.errorGeneric');
    };

    return (
        <div className="container mx-auto max-w-xl px-4 py-6 lg:px-8">
            <h1 className="text-center text-2xl font-bold text-color_text sm:text-3xl">{t('marks.claimTitle')}</h1>
            <p className="mt-2 text-center text-sm text-color_text_sec">{t('marks.claimIntro')}</p>

            {!result ? (
                <>
                    <div className="mt-6 overflow-hidden rounded-xl border border-border_detail bg-color_sec">
                        <video
                            ref={videoRef}
                            playsInline
                            muted
                            className="aspect-[4/3] w-full object-cover"
                            aria-label={t('marks.claimTitle')}
                        />
                        {cameraNote && (
                            <p className="border-t border-border_detail p-3 text-center text-sm text-color_text_sec">{t('marks.cameraOff')}</p>
                        )}
                    </div>

                    <form
                        className="mt-6 space-y-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            void submit();
                        }}
                    >
                        <label className="block">
                            <span className="text-sm font-medium text-color_text">{t('marks.dropLabel')}</span>
                            <input
                                value={dropSlug}
                                onChange={(e) => {
                                    setDropSlug(e.target.value.toLowerCase());
                                    void loadCard(e.target.value.toLowerCase());
                                }}
                                required
                                autoComplete="off"
                                className="mt-1 w-full rounded-lg border border-border_detail bg-color_sec px-3 py-2.5 text-color_text outline-none focus:border-color_text"
                            />
                        </label>
                        {card && (
                            <p className="rounded-lg border border-border_detail bg-color_sec px-3 py-2 text-sm text-color_text">
                                <span aria-hidden="true">{card.emoji}</span> {card.title}
                                {card.state !== 'live' ? <span className="text-color_text_sec"> · {card.state === 'upcoming' ? t('marks.not_started') : t('marks.ended')}</span> : null}
                            </p>
                        )}
                        <label className="block">
                            <span className="text-sm font-medium text-color_text">{t('marks.codeLabel')}</span>
                            <input
                                value={code}
                                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                required
                                minLength={6}
                                maxLength={6}
                                placeholder="482913"
                                className="mt-1 w-full rounded-lg border border-border_detail bg-color_sec px-3 py-3 text-center text-2xl font-bold tracking-[0.4em] text-color_text outline-none focus:border-color_text"
                            />
                        </label>
                        {status === 'error' && <p role="alert" className="text-sm text-red-600">{errorText(errorKey)}</p>}
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="min-h-11 w-full rounded-lg bg-color_text px-4 py-2.5 font-semibold text-background transition hover:opacity-90 disabled:opacity-60"
                        >
                            {t('marks.receive')}
                        </button>
                    </form>
                </>
            ) : (
                <div className="mt-8 text-center" role="status">
                    <div className="mx-auto w-fit">
                        <MarkStamp mark={{ id: result.slug, value: 1, target: 1, earned: true, title: result.title, emoji: result.emoji }} />
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-color_text">{status === 'already' ? t('marks.alreadyText') : t('marks.claimedTitle')}</h2>
                    {status === 'done' && <p className="mt-1 text-sm text-color_text_sec">{t('marks.claimedText')}</p>}
                </div>
            )}
        </div>
    );
}
