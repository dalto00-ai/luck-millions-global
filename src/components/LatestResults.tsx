'use client';

import { LOTTERIES } from '@/lib/lotteries';

export function LatestResults() {
    const recents = LOTTERIES.slice(0, 3); // Mock recent results

    return (
        <div className="px-6 pb-24">
            <h2 className="text-lg font-bold text-white mb-4">Latest Results</h2>
            <div className="space-y-4">
                {recents.map((lottery) => (
                    <div key={lottery.id} className="bg-[#1e231e] p-4 rounded-2xl border border-white/5 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="font-bold text-white">{lottery.name}</span>
                                <span className="text-xs text-zinc-500">Conc. 2654</span>
                            </div>
                            <span className="text-xs text-zinc-500">Yesterday</span>
                        </div>

                        <div className="flex gap-2 justify-between">
                            {lottery.stats.lastResult?.slice(0, 6).map((num) => (
                                <div key={num} className="w-8 h-8 rounded-full bg-[#2a302a] flex items-center justify-center text-xs font-bold text-zinc-300 border border-white/5">
                                    {num}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
