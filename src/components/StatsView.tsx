'use client';

import { LotteryStats, LotteryConfig } from '@/lib/lotteries';
import { Flame, Snowflake } from 'lucide-react';
import clsx from 'clsx';

export function StatsView({ stats, styles }: { stats: LotteryStats, styles: LotteryConfig['styles'] }) {
    return (
        <div className="space-y-6">
            {/* Hot Numbers */}
            <div className="rounded-xl bg-orange-50 dark:bg-orange-900/10 p-4 border border-orange-100 dark:border-orange-900/30">
                <div className="flex items-center gap-2 mb-3">
                    <Flame className="h-5 w-5 text-orange-500" />
                    <h3 className="text-sm font-semibold text-orange-900 dark:text-orange-100 uppercase tracking-wide">Hot Numbers</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {stats.hotNumbers.map((num) => (
                        <NumberBall key={`hot-${num}`} number={num} type="hot" />
                    ))}
                </div>
                <p className="mt-2 text-xs text-orange-600/80 dark:text-orange-200/60">Most frequent in last 20 draws</p>
            </div>

            {/* Cold Numbers */}
            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/10 p-4 border border-blue-100 dark:border-blue-900/30">
                <div className="flex items-center gap-2 mb-3">
                    <Snowflake className="h-5 w-5 text-blue-500" />
                    <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Cold Numbers</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {stats.coldNumbers.map((num) => (
                        <NumberBall key={`cold-${num}`} number={num} type="cold" />
                    ))}
                </div>
                <p className="mt-2 text-xs text-blue-600/80 dark:text-blue-200/60">Least drawn recently</p>
            </div>
        </div>
    );
}

function NumberBall({ number, type }: { number: number, type: 'hot' | 'cold' }) {
    const isHot = type === 'hot';
    return (
        <div className={clsx(
            "flex h-10 w-10 items-center justify-center rounded-full font-bold shadow-sm text-sm border",
            isHot
                ? "bg-white text-orange-600 border-orange-200 dark:bg-orange-950 dark:text-orange-200 dark:border-orange-800"
                : "bg-white text-blue-600 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800"
        )}>
            {number}
        </div>
    );
}
