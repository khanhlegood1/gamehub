import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jsPDF } from 'jspdf';
import {
    A4_HEIGHT_MM,
    A4_WIDTH_MM,
    TARGET_PRINT_SPECS,
    buildA4SheetPlan,
    toPrintableSticker,
    type PrintableSticker,
} from '../../src/lib/chip/sticker-print';
import type { PlacedSticker } from '../../src/lib/chip/sticker-preview';
import { buildStickerA4Pdf, exportStickersToA4Pdf } from '../../src/lib/chip/sticker-pdf';
import { svgViewBoxSize } from '../../src/lib/chip/sticker-rasterize';
import { STICKER_COPY_EN, STICKER_COPY_VI } from '../../src/components/chip-3d/sticker-copy';

function printable(id: string, sizeMm: number, target: PlacedSticker['target'] = 'laptop'): PrintableSticker {
    return {
        id,
        target,
        stickerId: id,
        title: id,
        art: '/sticker.svg',
        dataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
        sizeMm,
    };
}

test('an empty print scope has one blank A4 page', () => {
    assert.deepEqual(buildA4SheetPlan([]), { pageCount: 1, placements: [] });
});

test('a sticker starts inside the A4 content area at its real size', () => {
    const plan = buildA4SheetPlan([printable('car', 50)]);
    assert.equal(plan.pageCount, 1);
    assert.equal(plan.placements.length, 1);
    const item = plan.placements[0];
    assert.equal(item.xMm, 14);
    assert.equal(item.yMm, 38);
    assert.equal(item.sizeMm, 50);
});

test('shelf packing keeps every sticker inside the printable A4 bounds', () => {
    const plan = buildA4SheetPlan(Array.from({ length: 12 }, (_, index) => printable(`s-${index}`, 80)));
    assert.ok(plan.pageCount > 1);
    assert.equal(plan.placements.length, 12);
    for (const item of plan.placements) {
        assert.ok(item.xMm >= 14);
        assert.ok(item.xMm + item.sizeMm <= A4_WIDTH_MM - 14);
        assert.ok(item.yMm >= 38);
        assert.ok(item.yMm + item.sizeMm + 6 <= A4_HEIGHT_MM - 14 - 12);
    }
});

test('oversized and invalid sizes are clamped instead of producing an invalid page', () => {
    const plan = buildA4SheetPlan([printable('huge', 500), printable('invalid', Number.NaN)]);
    assert.equal(plan.placements.length, 2);
    for (const item of plan.placements) {
        assert.ok(item.sizeMm >= 12);
        assert.ok(item.sizeMm <= A4_WIDTH_MM - 28);
        assert.ok(item.xMm + item.sizeMm <= A4_WIDTH_MM - 14);
    }
});

test('print conversion uses the target default unless an exact size is present', () => {
    const base: PlacedSticker = {
        id: 'placed-1',
        target: 'phone',
        stickerId: 'radio',
        art: '/radio.svg',
        x: 0,
        y: 0,
        z: 0,
        nx: 0,
        ny: 0,
        nz: 1,
        size: 0.75,
        rotation: 0,
    };
    assert.equal(toPrintableSticker(base).sizeMm, TARGET_PRINT_SPECS.phone.defaultStickerMm);
    assert.equal(toPrintableSticker({ ...base, sizeMm: 33 }).sizeMm, 33);
    assert.equal(toPrintableSticker({ ...base, title: 'Radio' }).title, 'Radio');
});

test('both shipped print copy sets contain every setting label', () => {
    const keys = Object.keys(STICKER_COPY_EN.print) as (keyof typeof STICKER_COPY_EN.print)[];
    for (const copy of [STICKER_COPY_VI, STICKER_COPY_EN]) {
        for (const key of keys) assert.ok(copy.print[key], `missing print copy ${key}`);
    }
});

test('rasterizer reads the SVG viewBox used for aspect-ratio-correct PNG output', () => {
    assert.deepEqual(svgViewBoxSize('<svg viewBox="8 54 184 172"></svg>'), { width: 184, height: 172 });
    assert.deepEqual(svgViewBoxSize("<svg viewBox='0, 0, 100, 100'></svg>"), { width: 100, height: 100 });
    assert.equal(svgViewBoxSize('<svg></svg>'), null);
    assert.equal(svgViewBoxSize('<svg viewBox="0 0 0 100"></svg>'), null);
});

test('PDF writer creates real A4 pages with the same plan as the preview', async () => {
    const stickers = Array.from({ length: 12 }, (_, index) => printable(`pdf-${index}`, 80));
    const plan = buildA4SheetPlan(stickers);
    const doc = await buildStickerA4Pdf(stickers, 'laptop');
    assert.equal(doc.getNumberOfPages(), plan.pageCount);
    assert.ok(Math.abs(doc.internal.pageSize.getWidth() - A4_WIDTH_MM) < 0.01);
    assert.ok(Math.abs(doc.internal.pageSize.getHeight() - A4_HEIGHT_MM) < 0.01);
    const bytes = Buffer.from(doc.output('arraybuffer'));
    assert.equal(bytes.subarray(0, 5).toString('ascii'), '%PDF-');
    assert.ok(bytes.length > 1000);
});

test('PDF export uses the target filename and leaves empty scopes unsaved', async () => {
    // jsPDF's save plugin is present at runtime but absent from jsPDFAPI's type.
    const pdfApi = jsPDF.API as unknown as { save: (filename?: string) => unknown };
    const originalSave = pdfApi.save;
    let savedFilename: string | undefined;
    pdfApi.save = (filename?: string) => {
        savedFilename = filename;
    };
    try {
        await exportStickersToA4Pdf([], 'phone');
        assert.equal(savedFilename, undefined);
        await exportStickersToA4Pdf([printable('phone-1', 30, 'phone')], 'phone');
        assert.equal(savedFilename, 'phone-stickers-a4.pdf');
    } finally {
        pdfApi.save = originalSave;
    }
});
