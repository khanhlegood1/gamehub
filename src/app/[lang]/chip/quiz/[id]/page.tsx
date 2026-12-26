import { notFound } from 'next/navigation';
import Link from '@/src/components/locale-link';
import { Navbar } from '@/src/components/navbar/navbar';
import { Footer } from '@/src/components/footer';
import { ChipTabs } from '@/src/components/chip/chip-tabs';
import { QuizRun } from '@/src/components/quiz/quiz-run';
import { quizGames, quizPath, quizSlug } from '@/src/lib/quiz/catalog';
import { gameTitle } from '@/src/data/playcombo';
import { playPath } from '@/src/data/play-path';
import { serverT } from '@/src/lib/i18n/server-t';
import { langParam, pageMeta, pageText } from '@/src/lib/seo/meta';
import { quizRunProps } from '../run-props';

interface PageProps {
    params: Promise<{ lang?: string; id: string }>;
}

/** Only the games that have a quiz; any other address is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => quizGames().map((g) => ({ id: quizSlug(g.id) }));

const gameOf = (slug: string) => quizGames().find((g) => quizSlug(g.id) === slug);

export async function generateMetadata({ params }: PageProps) {
    const p = await params;
    const locale = langParam(p);
    const game = gameOf(p.id);
    if (!game) return {};
    const values = { game: gameTitle(game, serverT(locale)) };
    return pageMeta({
        title: pageText(locale, 'seo.chipQuizGame.title', values),
        description: pageText(locale, 'seo.chipQuizGame.description', values),
        path: quizPath(game.id),
        locale,
        only: ['vi', 'en'],
    });
}

/** One game's "Chip đố bạn" at its own address, so it can be shared and found. */
export default async function GameQuizPage({ params }: PageProps) {
    const p = await params;
    const locale = langParam(p);
    const game = gameOf(p.id);
    if (!game) notFound();
    const t = serverT(locale);

    return (
        <main className="relative min-h-screen bg-background pt-20 sm:pt-32 lg:pt-24">
            <Navbar />
            <ChipTabs current="/chip/quiz" width="max-w-3xl px-3 sm:px-4 lg:px-8" />
            <div className="mx-auto w-full max-w-3xl px-3 pb-16 sm:px-4 lg:px-8">
                <Link href="/chip/quiz" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-color_text underline">← {t('chipQuiz.back')}</Link>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-2xl font-bold text-color_text sm:text-3xl">{gameTitle(game, t)}</h1>
                    <Link
                        href={playPath(game.id)}
                        className="inline-flex min-h-11 items-center rounded-lg bg-color_accent px-4 py-2 text-sm font-bold text-white dark:text-background hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-color_text"
                    >
                        {t('chipQuiz.play')}
                    </Link>
                </div>
                <QuizRun key={game.id} {...quizRunProps(game.id, locale)} />
            </div>
            <Footer />
        </main>
    );
}
