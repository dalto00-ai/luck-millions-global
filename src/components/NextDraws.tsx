'use client';

import { LOTTERIES } from '@/lib/lotteries';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Link from 'next/link';

export function NextDraws({ locale }: { locale: string }) {
    // Show top 5 lotteries for now
    const featured = LOTTERIES.slice(0, 5);

    return (
        <div className="mb-8">
            <div className="flex items-center justify-between px-6 mb-4">
                <h2 className="text-lg font-bold text-white">Next Draws</h2>
                <Link href={`/${locale}/all`} className="text-xs text-primary hover:underline">View All</Link>
            </div>

            <div className="flex gap-4 overflow-x-auto pl-6 pr-6 pb-4 no-scrollbar snap-x">
                {featured.map((lottery) => (
                    <div key={lottery.id} className="snap-center shrink-0 w-[280px] bg-[#1e231e] rounded-2xl p-4 border border-white/5 relative overflow-hidden group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg ${lottery.styles.bg} bg-opacity-20`}>
                                <div className={`w-6 h-6 rounded-full ${lottery.styles.bg}`} />
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-zinc-400 uppercase tracking-wider">Estimated Jackpot</p>
                                <p className={`text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r ${lottery.styles.gradient}`}>
                                    {lottery.stats.jackpot}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="font-bold text-white text-lg">{lottery.name}</h3>
                                <div className="flex items-center gap-1 text-xs text-zinc-400 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                                    04h 23m 12s
                                </div>
                            </div>

                            <Link href={`/${locale}/lottery/${lottery.id}`} className="px-4 py-1.5 bg-primary text-black text-xs font-bold rounded-lg hover:bg-opacity-90 transition-colors">
                                PLAY
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
