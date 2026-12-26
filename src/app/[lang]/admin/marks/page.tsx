import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import Link from '@/src/components/locale-link';
import { auth } from '@/src/lib/auth/authConfig';
import { prisma } from '@/src/lib/prisma';
import { Navbar } from '@/src/components/navbar/navbar';
import { DropsAdmin } from './drops-admin';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Dấu ấn 9K · Game9K', robots: { index: false } };

/** Doc 143 · /admin/marks: offline mark drops and the kiosk screen (ADMIN only). */
export default async function AdminMarksPage() {
    const session = await auth();
    if (!session?.user?.id) redirect('/auth/sign-in?callbackUrl=%2Fadmin%2Fmarks');
    const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
    if (user?.role !== 'ADMIN') redirect('/');
    return (
        <main className="relative min-h-screen bg-background pt-20 sm:pt-32 lg:pt-24">
            <Navbar />
            <div className="container mx-auto max-w-5xl px-4 py-6 lg:px-8">
                <p className="text-sm">
                    <Link href="/admin" className="inline-flex min-h-11 items-center text-color_text_sec underline underline-offset-4 hover:text-color_text">
                        ← Trang quản trị
                    </Link>
                </p>
                <h1 className="text-2xl font-bold text-color_text sm:text-3xl">Dấu ấn 9K offline</h1>
                <p className="mt-2 max-w-2xl text-sm text-color_text_sec">
                    Tạo đợt phát cho sự kiện thật, mở màn hình quầy để chiếu mã QR. Mã 6 số đổi mỗi 60 phút; người chơi đã đăng nhập
                    nhập mã tại quầy sẽ nhận một dấu ấn. Mỗi người chỉ nhận một dấu mỗi đợt.
                </p>
                <DropsAdmin />
            </div>
        </main>
    );
}
