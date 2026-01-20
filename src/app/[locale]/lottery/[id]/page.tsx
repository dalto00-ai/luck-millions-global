import { AIGenerator } from '@/components/AIGenerator';
import { AnalysisView } from '@/components/AnalysisView';
import { LOTTERIES } from '@/lib/lotteries';
import { ChevronLeft, Settings } from 'lucide-react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import clsx from 'clsx';

// Helper to get lottery
function getLottery(id: string) {
    return LOTTERIES.find((l) => l.id === id);
}

export default async function LotteryPage({
    params,
}: {
    params: Promise<{ locale: string; id: string }>;
}) {
    const { locale, id } = await params;
    const lottery = getLottery(id);

    if (!lottery) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pb-12 text-foreground">
            {/* Header */}
            <header className="px-4 py-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10">
                <Link href={`/${locale}`} className="p-2 -ml-2 text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft className="h-6 w-6" />
                </Link>
                <h1 className="font-bold text-lg text-white">GERAR PALPITE</h1>
                <button className="p-2 -mr-2 text-zinc-400 hover:text-white transition-colors">
                    <Settings className="h-6 w-6" />
                </button>
            </header>

            <main className="px-4 space-y-8">
                {/* Lottery Selector */}
                <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar px-2">
                    {/* Active Lottery */}
                    <Link href={`/${locale}/lottery/${lottery.id}`}>
                        <div className={clsx(
                            "px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap flex items-center gap-2 shadow-lg transition-transform active:scale-95 border",
                            "bg-primary text-black border-primary"
                        )}>
                            <div className="w-2 h-2 rounded-full bg-black animate-pulse" />
                            {lottery.name}
                        </div>
                    </Link>

                    {/* Other Lotteries */}
                    {LOTTERIES.filter(l => l.id !== lottery.id).map(l => (
                        <Link key={l.id} href={`/${locale}/lottery/${l.id}`}>
                            <div className={clsx(
                                "px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap flex items-center gap-2 transition-all border",
                                "bg-[#1e231e] text-zinc-400 border-white/5 hover:border-white/20 hover:text-white hover:bg-white/5"
                            )}>
                                {l.name}
                            </div>
                        </Link>
                    ))}
                </div>

                <AIGenerator lottery={lottery} />

                <section>
                    <h2 className="text-sm font-bold text-zinc-400 mb-4 uppercase tracking-wider">Analysis</h2>
                    <AnalysisView stats={lottery.stats} styles={lottery.styles} />
                </section>
            </main>
        </div>
    );
}
