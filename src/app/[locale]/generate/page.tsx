'use client';

import { LotteryCard } from '@/components/LotteryCard';
import { LOTTERIES } from '@/lib/lotteries';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function GeneratePage({ params }: { params: { locale: string } }) {
    // const { locale } = React.use(params); // Next 15+ needs unwrapping, simplified here
    const locale = 'pt'; // Simplification for now, should use params properly

    return (
        <div className="min-h-screen bg-background text-foreground pb-24">
            <header className="px-4 py-6 flex items-center gap-4 sticky top-0 bg-background/80 backdrop-blur-md z-10">
                <Link href={`/${locale}`} className="p-2 -ml-2 text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft className="h-6 w-6" />
                </Link>
                <h1 className="font-bold text-lg text-white">Selecionar Jogo</h1>
            </header>

            <main className="px-4 space-y-4">
                <p className="text-zinc-500 text-sm mb-4">Escolha uma loteria para gerar seu palpite:</p>
                {LOTTERIES.map((lottery) => (
                    <Link key={lottery.id} href={`/${locale}/lottery/${lottery.id}`}>
                        <div className="bg-[#1e231e] p-4 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-[#252a25] transition-colors mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full ${lottery.styles.bg} flex items-center justify-center text-black font-bold`}>
                                    {lottery.name.substring(0, 1)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">{lottery.name}</h3>
                                    <p className="text-xs text-zinc-500">{lottery.stats.jackpot}</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
                                →
                            </div>
                        </div>
                    </Link>
                ))}
            </main>
        </div>
    );
}
