/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Adapted from khanhlegood1/ChipStickerClicker (Apache-2.0).
 */

import type { PlacedSticker, TargetObject } from './sticker-preview';

/** A4 is always 210 × 297 mm; all positions in this module use millimetres. */
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;

const MARGIN_MM = 14;
const HEADER_HEIGHT_MM = 24;
const FOOTER_HEIGHT_MM = 12;
const GAP_MM = 8;
const LABEL_SPACE_MM = 6;
const MIN_STICKER_MM = 12;

/** Physical defaults for the three objects already drawn by the sticker scene. */
export const TARGET_PRINT_SPECS: Record<
    TargetObject,
    { label: string; dimensionsLabel: string; defaultStickerMm: number }
> = {
    laptop: { label: 'Laptop', dimensionsLabel: '320 × 220 mm', defaultStickerMm: 50 },
    phone: { label: 'Phone', dimensionsLabel: '75 × 160 mm', defaultStickerMm: 30 },
    box: { label: 'Box', dimensionsLabel: '150 × 120 × 120 mm', defaultStickerMm: 40 },
};

/** The browser-ready representation shared by the A4 preview and the PDF writer. */
export interface PrintableSticker {
    id: string;
    target: TargetObject;
    stickerId: string;
    title: string;
    /** Original artwork, useful while a PNG is still being prepared. */
    art: string;
    /** PNG data URL used by jsPDF; the original art is used only as a temporary preview. */
    dataUrl: string;
    sizeMm: number;
}

export interface PackedStickerPlacement {
    sticker: PrintableSticker;
    page: number;
    xMm: number;
    yMm: number;
    sizeMm: number;
}

export interface A4SheetPlan {
    pageCount: number;
    placements: PackedStickerPlacement[];
}

/** Convert the scene's in-memory sticker to the data needed by the print sheet. */
export function toPrintableSticker(sticker: PlacedSticker, dataUrl = sticker.art): PrintableSticker {
    return {
        id: sticker.id,
        target: sticker.target,
        stickerId: sticker.stickerId,
        title: sticker.title ?? sticker.stickerId,
        art: sticker.art,
        dataUrl,
        sizeMm: sticker.sizeMm ?? TARGET_PRINT_SPECS[sticker.target].defaultStickerMm,
    };
}

/**
 * Shelf-pack stickers at their real millimetre size. The plan is pure so the
 * preview and PDF always make exactly the same page layout.
 */
export function buildA4SheetPlan(stickers: readonly PrintableSticker[]): A4SheetPlan {
    if (stickers.length === 0) return { pageCount: 1, placements: [] };

    const maxContentX = A4_WIDTH_MM - MARGIN_MM;
    const maxContentY = A4_HEIGHT_MM - MARGIN_MM - FOOTER_HEIGHT_MM;
    const maxStickerMm = Math.min(
        A4_WIDTH_MM - MARGIN_MM * 2,
        A4_HEIGHT_MM - MARGIN_MM * 2 - HEADER_HEIGHT_MM - FOOTER_HEIGHT_MM - LABEL_SPACE_MM,
    );
    const sorted = [...stickers].sort((a, b) => b.sizeMm - a.sizeMm || a.id.localeCompare(b.id));
    const placements: PackedStickerPlacement[] = [];
    let page = 1;
    let cursorX = MARGIN_MM;
    let cursorY = MARGIN_MM + HEADER_HEIGHT_MM;
    let rowHeight = 0;

    for (const sticker of sorted) {
        const sizeMm = Number.isFinite(sticker.sizeMm)
            ? Math.min(Math.max(sticker.sizeMm, MIN_STICKER_MM), maxStickerMm)
            : MIN_STICKER_MM;

        // Start a new shelf when the next sticker would cross the right margin.
        if (cursorX > MARGIN_MM && cursorX + sizeMm > maxContentX) {
            cursorX = MARGIN_MM;
            cursorY += rowHeight + LABEL_SPACE_MM + GAP_MM;
            rowHeight = 0;
        }

        // Start a new A4 page when this shelf would cross the footer.
        if (cursorY + sizeMm + LABEL_SPACE_MM > maxContentY) {
            page += 1;
            cursorX = MARGIN_MM;
            cursorY = MARGIN_MM + HEADER_HEIGHT_MM;
            rowHeight = 0;
        }

        const printable = { ...sticker, sizeMm };
        placements.push({ sticker: printable, page, xMm: cursorX, yMm: cursorY, sizeMm });
        cursorX += sizeMm + GAP_MM;
        rowHeight = Math.max(rowHeight, sizeMm);
    }

    return { pageCount: page, placements };
}
