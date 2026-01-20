'use client';

import { Lottery } from '@/lib/lotteries';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Dices, Flame, Snowflake, Wand2, RefreshCw, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

type Strategy = 'random' | 'hot' | 'cold';

export function AIGenerator({ lottery }: { lottery: Lottery }) {
    const [prediction, setPrediction] = useState<number[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [strategy, setStrategy] = useState<Strategy>('hot');

    const tStrategies = useTranslations('Strategies');
    const tCommon = useTranslations('Common');

    const generatePrediction = () => {
        setIsGenerating(true);
        const delay = strategy === 'random' ? 500 : 1500;

        setTimeout(() => {
            const { range, pickCount, stats } = lottery;
            const [min, max] = range;
            let pool: number[] = [];

            // Add all numbers once
            for (let i = min; i <= max; i++) pool.push(i);

            if (strategy === 'hot') {
                stats.hotNumbers.forEach(n => {
                    if (n >= min && n <= max) pool.push(n, n, n, n);
                });
            } else if (strategy === 'cold') {
                stats.coldNumbers.forEach(n => {
                    if (n >= min && n <= max) pool.push(n, n, n, n);
                });
            }

            // Shuffle pool
            pool.sort(() => Math.random() - 0.5);

            const result = new Set<number>();
            while (result.size < pickCount) {
                const randomIndex = Math.floor(Math.random() * pool.length);
                result.add(pool[randomIndex]);
            }

            setPrediction(Array.from(result).sort((a, b) => a - b));
            setIsGenerating(false);
        }, delay);
    };

    return (
        <div className="space-y-6">
            {/* Strategy Selector */}
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{tStrategies('title')}</h3>
                    <button className="text-xs text-primary hover:underline">{tStrategies('view_details')}</button>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    <StrategyCard
                        icon={Dices}
                        label={tStrategies('random')}
                        active={strategy === 'random'}
                        onClick={() => setStrategy('random')}
                    />
                    <StrategyCard
                        icon={Flame}
                        label={tStrategies('hot')}
                        active={strategy === 'hot'}
                        onClick={() => setStrategy('hot')}
                    />
                    <StrategyCard
                        icon={Snowflake}
                        label={tStrategies('cold')}
                        active={strategy === 'cold'}
                        onClick={() => setStrategy('cold')}
                    />
                </div>
            </div>

            {/* Main Result Card */}
            <div className="bg-[#1e231e] rounded-[2rem] p-6 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />

                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-2 text-yellow-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 8a6 6 0 0 1 12 0c0-7 3-9 3-9H3s3 2 3 9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
                        <span className="font-bold">{tCommon('next_jackpot')}</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{lottery.stats.jackpot}</div>
                    <div className="text-xs text-zinc-500 mt-1">{tCommon('draw')} • 2026</div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-8 min-h-[80px]">
                    {isGenerating ? (
                        <div className="flex gap-2">
                            {[...Array(lottery.pickCount)].map((_, i) => (
                                <div key={i} className="h-14 w-14 rounded-full bg-white/5 animate-pulse" />
                            ))}
                        </div>
                    ) : prediction.length > 0 ? (
                        prediction.map((num, idx) => (
                            <motion.div
                                key={num}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: idx * 0.1, type: "spring" }}
                                className="h-14 w-14 rounded-full bg-gradient-to-br from-[#2a302a] to-[#1e231e] border-2 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)] flex items-center justify-center text-xl font-bold text-white relative"
                            >
                                {num}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/50 to-transparent" />
                                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-4 rounded-full bg-white/10 blur-[2px]" />
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center text-sm text-zinc-500 py-6">
                            Select a strategy and generate your lucky numbers.
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-green-500 mb-6 bg-green-500/10 py-2 rounded-full max-w-[280px] mx-auto">
                    <Wand2 className="h-3 w-3" />
                    <span>Frequência alta nos últimos 6 meses</span>
                </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
                <button
                    onClick={generatePrediction}
                    disabled={isGenerating}
                    className="w-full py-4 rounded-xl font-bold text-black bg-primary hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(74,255,5,0.2)] active:scale-[0.98]"
                >
                    <RefreshCw className={clsx("h-5 w-5", isGenerating && "animate-spin")} />
                    {isGenerating ? 'GENERATING...' : tCommon('generate')}
                </button>

                <button className="w-full py-4 rounded-xl font-bold text-yellow-500 border border-yellow-500/30 hover:bg-yellow-500/10 transition-colors flex items-center justify-center gap-2">
                    <Bookmark className="h-5 w-5" />
                    SALVAR JOGO
                </button>
            </div>
        </div>
    );
}

function StrategyCard({ icon: Icon, label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={clsx(
                "relative min-w-[100px] h-24 rounded-2xl border flex flex-col items-center justify-center gap-3 transition-all",
                active
                    ? "bg-[#1e231e] border-primary text-white shadow-[0_0_15px_rgba(74,255,5,0.15)]"
                    : "bg-[#1e231e] border-white/5 text-zinc-500 hover:border-white/10"
            )}
        >
            {active && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                    POPULAR
                </div>
            )}
            <div className={clsx("p-2 rounded-lg", active ? "bg-primary text-black" : "bg-white/5 text-zinc-500")}>
                <Icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium">{label}</span>
        </button>
    );
}
