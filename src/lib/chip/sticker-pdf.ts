/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Adapted from khanhlegood1/ChipStickerClicker (Apache-2.0).
 */

import type { jsPDF } from 'jspdf';
import type { TargetObject } from './sticker-preview';
import {
    A4_HEIGHT_MM,
    A4_WIDTH_MM,
    TARGET_PRINT_SPECS,
    buildA4SheetPlan,
    type PrintableSticker,
} from './sticker-print';

const MARGIN_MM = 14;

export interface StickerPdfOptions {
    includeCutGuides?: boolean;
    /** The reference modal's "All Objects" mode changes the sheet heading. */
    allTargets?: boolean;
}

/**
 * Build a real A4 PDF, not a screenshot of the preview. jsPDF is loaded only
 * when the player explicitly downloads, keeping it out of the initial page.
 */
export async function buildStickerA4Pdf(
    stickers: readonly PrintableSticker[],
    activeTarget: TargetObject,
    options: StickerPdfOptions = {},
): Promise<jsPDF> {
    if (stickers.length === 0) throw new Error('No stickers to export.');
    const includeCutGuides = options.includeCutGuides ?? true;
    const plan = buildA4SheetPlan(stickers);
    const spec = TARGET_PRINT_SPECS[activeTarget];
    const { jsPDF: PDFDocument } = await import('jspdf');
    const doc = new PDFDocument({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
    });

    // Keep the technical PDF wording ASCII: the built-in PDF fonts do not
    // contain every Vietnamese or other locale glyph.
    const targetLabel = options.allTargets ? 'ALL OBJECTS' : spec.label.toUpperCase();
    const dimensions = options.allTargets
        ? 'VARIOUS OBJECT SIZES'
        : spec.dimensionsLabel.replace(/×/g, 'x');

    for (let page = 1; page <= plan.pageCount; page += 1) {
        if (page > 1) doc.addPage('a4', 'portrait');

        doc.setFont('courier', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(20, 20, 20);
        doc.text('STICKER CLICKER // PRINT & CUT SHEET', MARGIN_MM, MARGIN_MM + 4);

        doc.setFont('courier', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(90, 90, 95);
        doc.text(
            `TARGET: ${targetLabel} (${dimensions})  -  ${stickers.length} STICKER${stickers.length === 1 ? '' : 'S'}  -  1:1 SCALE  -  PAGE ${page}/${plan.pageCount}`,
            MARGIN_MM,
            MARGIN_MM + 10,
        );

        // A real 50 mm calibration ruler in the top-right corner.
        const rulerEndX = A4_WIDTH_MM - MARGIN_MM;
        const rulerStartX = rulerEndX - 50;
        const rulerY = MARGIN_MM + 6;
        doc.setDrawColor(35, 35, 40);
        doc.setLineWidth(0.35);
        doc.line(rulerStartX, rulerY, rulerEndX, rulerY);
        for (let mm = 0; mm <= 50; mm += 10) {
            const x = rulerStartX + mm;
            const tickHeight = mm === 0 || mm === 50 ? 3 : 2;
            doc.line(x, rulerY - tickHeight, x, rulerY + tickHeight * 0.5);
        }
        doc.setFontSize(7);
        doc.setTextColor(70, 70, 75);
        doc.text('0', rulerStartX - 1, rulerY + 4.5);
        doc.text('50 mm SCALE CHECK', rulerEndX - 27, rulerY + 4.5);

        doc.setDrawColor(215, 215, 220);
        doc.setLineWidth(0.25);
        doc.line(MARGIN_MM, MARGIN_MM + 15.5, A4_WIDTH_MM - MARGIN_MM, MARGIN_MM + 15.5);

        const pageItems = plan.placements.filter((item) => item.page === page);
        for (const item of pageItems) {
            const { xMm, yMm, sizeMm, sticker } = item;
            if (!sticker.dataUrl.startsWith('data:image/png')) {
                throw new Error('Sticker PNG is still being prepared.');
            }

            if (includeCutGuides) {
                doc.setDrawColor(185, 185, 195);
                doc.setLineWidth(0.2);
                doc.setLineDashPattern([1.5, 1.5], 0);
                doc.rect(xMm, yMm, sizeMm, sizeMm);
                doc.setLineDashPattern([], 0);

                // Corner trim ticks, outside the dashed cut rectangle.
                const tick = 2.2;
                doc.setDrawColor(90, 90, 100);
                doc.setLineWidth(0.25);
                doc.line(xMm - 1.5, yMm, xMm + tick, yMm);
                doc.line(xMm, yMm - 1.5, xMm, yMm + tick);
                doc.line(xMm + sizeMm - tick, yMm, xMm + sizeMm + 1.5, yMm);
                doc.line(xMm + sizeMm, yMm - 1.5, xMm + sizeMm, yMm + tick);
                doc.line(xMm - 1.5, yMm + sizeMm, xMm + tick, yMm + sizeMm);
                doc.line(xMm, yMm + sizeMm - tick, xMm, yMm + sizeMm + 1.5);
                doc.line(xMm + sizeMm - tick, yMm + sizeMm, xMm + sizeMm + 1.5, yMm + sizeMm);
                doc.line(xMm + sizeMm, yMm + sizeMm - tick, xMm + sizeMm, yMm + sizeMm + 1.5);
            }

            doc.addImage(sticker.dataUrl, 'PNG', xMm, yMm, sizeMm, sizeMm, undefined, 'FAST');
            doc.setFont('courier', 'normal');
            doc.setFontSize(7);
            doc.setTextColor(95, 95, 105);
            const roundedMm = Math.round(sizeMm);
            doc.text(`${roundedMm}x${roundedMm}mm`, xMm, yMm + sizeMm + 3.8);
        }

        doc.setFont('courier', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(120, 120, 125);
        doc.text(
            'PRINT AT 100% (ACTUAL SIZE) ON A4 STICKER PAPER OR CARDSTOCK - DO NOT SCALE TO FIT.',
            MARGIN_MM,
            A4_HEIGHT_MM - MARGIN_MM + 2,
        );
    }

    return doc;
}

/** Build and save the PDF using the browser's download flow. */
export async function exportStickersToA4Pdf(
    stickers: readonly PrintableSticker[],
    activeTarget: TargetObject,
    options: StickerPdfOptions = {},
): Promise<void> {
    if (stickers.length === 0) return;
    const doc = await buildStickerA4Pdf(stickers, activeTarget, options);
    await doc.save(`${activeTarget}-stickers-a4.pdf`);
}
