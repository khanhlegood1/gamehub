'use client';

/**
 * The 2D fallback of the sticker preview (docs/nghiep-vu/142-xem-truoc-in-sticker.md),
 * shown until the player presses "3D" (or if WebGL is unavailable). It states what the
 * page is and points at the 3D view; the full interaction lives in the 3D stage.
 */
import { useStickerCopy } from '@/src/components/chip-3d/sticker-copy';

export function StickerFallback() {
    const c = useStickerCopy();
    return (
        <div className="mx-auto w-full max-w-[1680px] px-4 pb-10 lg:px-6 2xl:px-8">
            <h1 className="text-2xl font-bold text-color_text sm:text-3xl">{c.title}</h1>
            <p className="mt-2 max-w-2xl text-color_text">{c.lead}</p>
        </div>
    );
}
