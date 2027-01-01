import { embedUrl } from '@/src/lib/guide-videos/rules';

/** YouTube's player inside the page, with nothing over it. Drawn only after a press. */
export function YouTubePlayer({ videoId, lang, title }: { videoId: string; lang: string; title: string }) {
    return (
        <iframe
            src={embedUrl(videoId, lang)}
            title={`YouTube · ${title}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video min-h-[200px] w-full rounded-lg border-0 bg-black"
        />
    );
}
