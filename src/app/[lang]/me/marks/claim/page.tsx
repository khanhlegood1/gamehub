import type { Metadata } from 'next';
import { Navbar } from '@/src/components/navbar/navbar';
import { Footer } from '@/src/components/footer';
import { ClaimView } from './claim-view';

export const metadata: Metadata = { title: 'Nhận Dấu ấn 9K · Game9K', robots: { index: false } };

/** Doc 143 · Phase 1: claim an offline Dấu ấn 9K with the kiosk code. The drop comes from the kiosk QR. */
export default async function ClaimMarkPage({ searchParams }: { searchParams: Promise<{ drop?: string }> }) {
    const { drop } = await searchParams;
    return (
        <main className="relative min-h-screen bg-background pt-20 sm:pt-32 lg:pt-24">
            <Navbar />
            <ClaimView initialDrop={typeof drop === 'string' ? drop : ''} />
            <div className="mt-16">
                <Footer />
            </div>
        </main>
    );
}
