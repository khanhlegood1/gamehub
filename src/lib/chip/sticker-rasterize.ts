/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Adapted from khanhlegood1/ChipStickerClicker (Apache-2.0).
 *
 * Browser-only conversion of the existing SVG artwork into a transparent PNG.
 * The white, slightly dilated silhouette gives the printed sticker a die-cut
 * vinyl border, like the reference ChipStickerClicker print flow.
 *
 * Nothing runs on the server: callers invoke this from a client effect or an
 * explicit download action. Results are cached by artwork URL.
 */
const RASTER_SIZE = 512;
const ART_PADDING = 64;
const BORDER_RADIUS_PX = 18;
const cache = new Map<string, Promise<string>>();

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Could not load sticker artwork.'));
        image.src = src;
    });
}

/** Read a viewBox when an SVG has no intrinsic width/height attributes. */
async function readSvgMarkup(art: string): Promise<string | null> {
    try {
        if (art.startsWith('data:image/svg+xml,')) {
            return decodeURIComponent(art.slice('data:image/svg+xml,'.length));
        }
        if (art.startsWith('data:image/svg+xml;base64,')) {
            return atob(art.slice('data:image/svg+xml;base64,'.length));
        }
        // The inventory uses same-origin static files. Do not fetch arbitrary
        // external artwork: it could taint the canvas or leak a request.
        if (art.startsWith('/')) {
            const response = await fetch(art);
            return response.ok ? await response.text() : null;
        }
    } catch {
        return null;
    }
    return null;
}

/** Read a viewBox when an SVG has no intrinsic width/height attributes. */
export function svgViewBoxSize(markup: string | null): { width: number; height: number } | null {
    if (!markup) return null;
    const value = /viewBox\s*=\s*["']([^"']+)["']/i.exec(markup)?.[1];
    if (!value) return null;
    const parts = value.trim().split(/[\s,]+/).map(Number);
    if (parts.length !== 4) return null;
    const [, , width, height] = parts;
    return width > 0 && height > 0 ? { width, height } : null;
}

function canvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not initialize sticker canvas.');
    return context;
}

async function rasterize(art: string): Promise<string> {
    const [image, markup] = await Promise.all([loadImage(art), readSvgMarkup(art)]);
    const viewBox = svgViewBoxSize(markup);
    const naturalWidth = viewBox?.width || image.naturalWidth || image.width || RASTER_SIZE;
    const naturalHeight = viewBox?.height || image.naturalHeight || image.height || RASTER_SIZE;

    const work = document.createElement('canvas');
    work.width = work.height = RASTER_SIZE;
    const workContext = canvasContext(work);
    const fit = (RASTER_SIZE - ART_PADDING * 2) / Math.max(naturalWidth, naturalHeight);
    const width = naturalWidth * fit;
    const height = naturalHeight * fit;
    workContext.clearRect(0, 0, RASTER_SIZE, RASTER_SIZE);
    workContext.drawImage(image, (RASTER_SIZE - width) / 2, (RASTER_SIZE - height) / 2, width, height);

    // A white silhouette is the source for the die-cut border.
    const silhouette = document.createElement('canvas');
    silhouette.width = silhouette.height = RASTER_SIZE;
    const silhouetteContext = canvasContext(silhouette);
    silhouetteContext.drawImage(work, 0, 0);
    silhouetteContext.globalCompositeOperation = 'source-in';
    silhouetteContext.fillStyle = '#ffffff';
    silhouetteContext.fillRect(0, 0, RASTER_SIZE, RASTER_SIZE);
    silhouetteContext.globalCompositeOperation = 'source-over';

    const output = document.createElement('canvas');
    output.width = output.height = RASTER_SIZE;
    const outputContext = canvasContext(output);

    // A subtle grey outer hairline keeps the white border visible on paper.
    const edge = document.createElement('canvas');
    edge.width = edge.height = RASTER_SIZE;
    const edgeContext = canvasContext(edge);
    const edgeRadius = BORDER_RADIUS_PX + 2.5;
    for (let i = 0; i < 24; i += 1) {
        const angle = (i / 24) * Math.PI * 2;
        edgeContext.drawImage(silhouette, Math.cos(angle) * edgeRadius, Math.sin(angle) * edgeRadius);
    }
    edgeContext.globalCompositeOperation = 'source-in';
    edgeContext.fillStyle = '#c8c8d0';
    edgeContext.fillRect(0, 0, RASTER_SIZE, RASTER_SIZE);
    edgeContext.globalCompositeOperation = 'source-over';
    outputContext.drawImage(edge, 0, 0);

    // Dilate the silhouette inwards to make a smooth white vinyl rim.
    for (const radius of [BORDER_RADIUS_PX, 12, 6]) {
        for (let i = 0; i < 24; i += 1) {
            const angle = (i / 24) * Math.PI * 2;
            outputContext.drawImage(silhouette, Math.cos(angle) * radius, Math.sin(angle) * radius);
        }
    }
    outputContext.drawImage(silhouette, 0, 0);
    outputContext.drawImage(work, 0, 0);
    return output.toDataURL('image/png');
}

/** Return a cached PNG data URL for one inventory artwork. */
export function rasterizeStickerArt(art: string): Promise<string> {
    const existing = cache.get(art);
    if (existing) return existing;
    const pending = rasterize(art);
    cache.set(art, pending);
    pending.catch(() => {
        if (cache.get(art) === pending) cache.delete(art);
    });
    return pending;
}
