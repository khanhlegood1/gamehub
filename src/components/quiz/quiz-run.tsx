'use client';

/** One quiz on a /chip/quiz page: remembers that it was finished, shares its address, offers an unfinished one. */
import { useState } from 'react';
import Link from '@/src/components/locale-link';
import { WikiQuiz, type WikiQuizCopy } from '@/src/components/wiki/wiki-quiz';
import { markSolved, nextUnsolved, readSolved } from '@/src/lib/quiz/solved';
import type { WikiQuestion } from '@/src/lib/wiki/types';

export interface QuizRunCopy {
    share: string;
    copied: string;
    next: string;
}

const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';
const SECOND = `inline-flex min-h-11 items-center rounded-lg border border-border_detail bg-color_sec px-4 text-sm font-bold text-color_text hover:border-color_accent ${FOCUS}`;

export function QuizRun({
    gameId,
    questions,
    quizCopy,
    copy,
    path,
    order,
}: {
    gameId: string;
    questions: WikiQuestion[];
    quizCopy: WikiQuizCopy;
    copy: QuizRunCopy;
    /** The address to share, with the language prefix. */
    path: string;
    /** Every quiz id and address, to pick the next one. */
    order: { id: string; href: string }[];
}) {
    const [next, setNext] = useState<string>();
    const [copied, setCopied] = useState(false);

    const done = () => {
        markSolved(gameId);
        const id = nextUnsolved(order.map((o) => o.id), gameId, readSolved());
        setNext(order.find((o) => o.id === id)?.href);
    };

    const share = async () => {
        const url = `${window.location.origin}${path}`;
        try {
            if (navigator.share) await navigator.share({ title: quizCopy.title, url });
            else {
                await navigator.clipboard.writeText(url);
                setCopied(true);
            }
        } catch {
            // The share sheet was closed, or the clipboard is refused: nothing to do.
        }
    };

    return (
        <>
            <WikiQuiz questions={questions} copy={quizCopy} onDone={done} />
            <div className="mt-4 flex flex-wrap items-center gap-3">
                {next ? (
                    <Link href={next} prefetch={false} data-testid="quiz-next" className={SECOND}>{copy.next} →</Link>
                ) : null}
                <button type="button" onClick={share} className={SECOND}>{copy.share}</button>
                <span role="status" className="text-sm text-color_text_sec">{copied ? copy.copied : ''}</span>
            </div>
        </>
    );
}
