'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Adapted from khanhlegood1/ChipStickerClicker (Apache-2.0).
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import type { PlacedSticker, TargetObject } from '@/src/lib/chip/sticker-preview';
import { rasterizeStickerArt } from '@/src/lib/chip/sticker-rasterize';
import { exportStickersToA4Pdf } from '@/src/lib/chip/sticker-pdf';
import {
    A4_HEIGHT_MM,
    A4_WIDTH_MM,
    TARGET_PRINT_SPECS,
    buildA4SheetPlan,
    toPrintableSticker,
} from '@/src/lib/chip/sticker-print';
import { useStickerCopy } from './sticker-copy';

interface StickerPrintModalProps {
    open: boolean;
    onClose: () => void;
    activeTarget: TargetObject;
    placedStickers: PlacedSticker[];
}

const BUTTON = 'min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';

/** Real-scale A4 preview and download, using the same placed-sticker state as the 3D scene. */
export function StickerPrintModal({ open, onClose, activeTarget, placedStickers }: StickerPrintModalProps) {
    const c = useStickerCopy();
    const [scope, setScope] = useState<'current' | 'all'>('current');
    const [includeCutGuides, setIncludeCutGuides] = useState(true);
    const [pngByArt, setPngByArt] = useState<Record<string, string>>({});
    const [preparing, setPreparing] = useState(false);
    const [exporting, setExporting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const closeButton = useRef<HTMLButtonElement>(null);

    const selected = useMemo(
        () => scope === 'all'
            ? placedStickers
            : placedStickers.filter((sticker) => sticker.target === activeTarget),
        [placedStickers, scope, activeTarget],
    );
    const artwork = useMemo(
        () => [...new Set(selected.map((sticker) => sticker.art))],
        [selected],
    );

    // Rasterize only while the print sheet is open. The original SVG remains
    // visible in the preview until its PNG is ready. Only the selected scope is
    // prepared, so a bad image on another object cannot block this sheet.
    useEffect(() => {
        if (!open) return;
        let live = true;
        setError(null);
        if (artwork.length === 0) {
            setPreparing(false);
            return () => {
                live = false;
            };
        }
        setPreparing(true);
        Promise.all(
            artwork.map(async (art) => [art, await rasterizeStickerArt(art)] as const),
        )
            .then((entries) => {
                if (!live) return;
                setPngByArt((current) => ({ ...current, ...Object.fromEntries(entries) }));
            })
            .catch(() => {
                if (live) setError(c.print.error);
            })
            .finally(() => {
                if (live) setPreparing(false);
            });
        return () => {
            live = false;
        };
    }, [open, artwork, c.print.error]);

    useEffect(() => {
        if (!open) return;
        closeButton.current?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    const stickersToExport = useMemo(
        () => selected.map((sticker) => toPrintableSticker(sticker, pngByArt[sticker.art] ?? sticker.art)),
        [selected, pngByArt],
    );
    const current = useMemo(
        () => placedStickers.filter((sticker) => sticker.target === activeTarget),
        [placedStickers, activeTarget],
    );
    const plan = useMemo(() => buildA4SheetPlan(stickersToExport), [stickersToExport]);
    const pages = Array.from({ length: plan.pageCount }, (_, index) => index + 1);
    const spec = TARGET_PRINT_SPECS[activeTarget];
    const targetLabel = c.target[activeTarget];
    const allReady = artwork.every((art) => Boolean(pngByArt[art]));
    const canDownload = stickersToExport.length > 0 && allReady && !preparing && !exporting && !error;

    if (!open) return null;

    const download = async () => {
        if (!canDownload) return;
        setExporting(true);
        setError(null);
        try {
            await exportStickersToA4Pdf(stickersToExport, activeTarget, {
                includeCutGuides,
                allTargets: scope === 'all',
            });
            onClose();
        } catch {
            setError(c.print.error);
        } finally {
            setExporting(false);
        }
    };

    const currentLabel = c.print.currentOnly
        .replace('{target}', targetLabel)
        .replace('{count}', String(current.length));
    const allLabel = c.print.allObjects.replace('{count}', String(placedStickers.length));
    const subtitleTarget = scope === 'all' ? c.print.allTargets : `${targetLabel} (${spec.dimensionsLabel})`;
    const emptyText = c.print.empty.replace('{target}', targetLabel);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sticker-print-title"
        >
            <div className="flex max-h-[94dvh] w-full max-w-4xl flex-col border border-[#1a1a1a] bg-white text-[#141414] shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1a1a1a] px-4 py-3 sm:px-5">
                    <div>
                        <h2 id="sticker-print-title" className="text-sm font-bold sm:text-base">
                            A4 PRINT &amp; CUT SHEET (1:1 REAL-LIFE SCALE)
                        </h2>
                        <p className="mt-1 text-xs text-zinc-600">
                            {subtitleTarget} · {stickersToExport.length} sticker{stickersToExport.length === 1 ? '' : 's'} · {plan.pageCount} A4 page{plan.pageCount === 1 ? '' : 's'} (210 × 297 mm)
                        </p>
                    </div>
                    <button
                        ref={closeButton}
                        type="button"
                        onClick={onClose}
                        className={`${BUTTON} border-[#1a1a1a] bg-white px-3 text-xs hover:bg-zinc-100`}
                    >
                        {c.print.close}
                    </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-[#fafafa] px-4 py-2 text-xs sm:px-5">
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            aria-pressed={scope === 'current'}
                            onClick={() => setScope('current')}
                            className={`${BUTTON} px-3 text-xs ${scope === 'current' ? 'border-[#1a1a1a] bg-[#141414] text-white' : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#1a1a1a]'}`}
                        >
                            {currentLabel}
                        </button>
                        <button
                            type="button"
                            aria-pressed={scope === 'all'}
                            onClick={() => setScope('all')}
                            className={`${BUTTON} px-3 text-xs ${scope === 'all' ? 'border-[#1a1a1a] bg-[#141414] text-white' : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#1a1a1a]'}`}
                        >
                            {allLabel}
                        </button>
                    </div>
                    <label className="flex min-h-11 cursor-pointer select-none items-center gap-2">
                        <input
                            type="checkbox"
                            checked={includeCutGuides}
                            onChange={(event) => setIncludeCutGuides(event.target.checked)}
                            className="accent-[#141414]"
                        />
                        <span>{c.print.cutGuides}</span>
                    </label>
                </div>

                <div className="flex flex-1 flex-col items-center gap-6 overflow-y-auto bg-zinc-100 p-4 sm:p-6">
                    {stickersToExport.length === 0 ? (
                        <div className="w-full max-w-md border border-dashed border-zinc-400 bg-white p-8 text-center">
                            <p className="text-sm font-semibold">{emptyText}</p>
                            <p className="mt-2 text-xs text-zinc-600">{c.print.emptyHint}</p>
                        </div>
                    ) : (
                        pages.map((pageNumber) => {
                            const items = plan.placements.filter((item) => item.page === pageNumber);
                            return (
                                <div
                                    key={pageNumber}
                                    className="relative w-full max-w-[440px] border border-[#1a1a1a] bg-white shadow-sm"
                                    style={{ aspectRatio: `${A4_WIDTH_MM} / ${A4_HEIGHT_MM}` }}
                                    aria-label={`A4 page ${pageNumber}/${plan.pageCount}`}
                                >
                                    <div
                                        className="absolute flex items-start justify-between gap-2 text-[#141414]"
                                        style={{
                                            left: `${(14 / A4_WIDTH_MM) * 100}%`,
                                            right: `${(14 / A4_WIDTH_MM) * 100}%`,
                                            top: `${(12 / A4_HEIGHT_MM) * 100}%`,
                                        }}
                                    >
                                        <div>
                                            <div className="text-[8px] font-bold sm:text-[9px]">STICKER CLICKER // PRINT &amp; CUT</div>
                                            <div className="mt-0.5 text-[7px] font-normal text-zinc-500 sm:text-[7.5px]">
                                                {subtitleTarget.toUpperCase()} · PAGE {pageNumber}/{plan.pageCount}
                                            </div>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <div
                                                className="ml-auto h-2 border-b border-[#141414]"
                                                style={{ width: `${(50 / (A4_WIDTH_MM - 28)) * 100}%` }}
                                            />
                                            <div className="mt-0.5 text-[6px] font-normal text-zinc-500 sm:text-[7px]">50 mm SCALE CHECK</div>
                                        </div>
                                    </div>

                                    {items.map((item) => (
                                        <div
                                            key={item.sticker.id}
                                            className="absolute"
                                            style={{
                                                left: `${(item.xMm / A4_WIDTH_MM) * 100}%`,
                                                top: `${(item.yMm / A4_HEIGHT_MM) * 100}%`,
                                                width: `${(item.sizeMm / A4_WIDTH_MM) * 100}%`,
                                                height: `${(item.sizeMm / A4_HEIGHT_MM) * 100}%`,
                                            }}
                                        >
                                            {includeCutGuides && (
                                                <>
                                                    <div className="absolute inset-0 border border-dashed border-zinc-400" />
                                                    <span className="absolute -left-1 -top-1 h-2 w-3 border-l border-t border-zinc-500" />
                                                    <span className="absolute -right-1 -top-1 h-2 w-3 border-r border-t border-zinc-500" />
                                                    <span className="absolute -bottom-1 -left-1 h-2 w-3 border-b border-l border-zinc-500" />
                                                    <span className="absolute -bottom-1 -right-1 h-2 w-3 border-b border-r border-zinc-500" />
                                                </>
                                            )}
                                            {/* eslint-disable-next-line @next/next/no-img-element -- data URL is prepared locally for print */}
                                            <img
                                                src={item.sticker.dataUrl}
                                                alt={item.sticker.title}
                                                draggable={false}
                                                className="h-full w-full object-contain"
                                            />
                                            <span className="absolute -bottom-4 left-0 whitespace-nowrap text-[7px] tabular-nums text-zinc-500 sm:text-[7.5px]">
                                                {Math.round(item.sizeMm)}×{Math.round(item.sizeMm)}mm
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1a1a1a] bg-white px-4 py-3 sm:px-5">
                    <div className="max-w-xl">
                        <p className="text-xs text-zinc-500">{c.print.hint}</p>
                        <div aria-live="polite">
                            {preparing && <p className="mt-1 text-xs text-zinc-500">{c.print.preparing}</p>}
                            {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
                        </div>
                    </div>
                    <button
                        type="button"
                        disabled={!canDownload}
                        onClick={() => void download()}
                        className="min-h-11 rounded-xl border border-[#1a1a1a] bg-[#9ce023] px-5 text-xs font-bold tracking-wider text-[#141414] hover:bg-[#8ed01b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {exporting ? c.print.downloading : c.print.download}
                    </button>
                </div>
            </div>
        </div>
    );
}
