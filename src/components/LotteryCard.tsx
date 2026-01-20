'use client';

import { Lottery } from '@/lib/lotteries';
import { Calendar, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import clsx from 'clsx';

export function LotteryCard({ lottery }: { lottery: Lottery }) {
    const params = useParams();
    const locale = params?.locale || 'en';

    return (
        <Link href={`/${locale}/lottery/${lottery.id}`}>
            <div className="group relative overflow-hidden rounded-xl bg-white p-4 shadow-sm transition-all hover:shadow-md dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className={clsx("absolute left-0 top-0 bottom-0 w-1.5", lottery.styles.bg)} />

                <div className="flex items-center justify-between">
                    <div className="pl-3">
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{lottery.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {lottery.stats.nextDrawDate}
                            </span>
                            <span>•</span>
                            <span>{lottery.country}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className={clsx("text-sm font-medium flex items-center justify-end gap-1", lottery.styles.text)}>
                            <DollarSign className="h-3 w-3" />
                            {lottery.stats.jackpot}
                        </div>
                        <div className="text-[10px] text-zinc-400">Jackpot</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
