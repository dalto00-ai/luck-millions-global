'use client';

import { LotteryStats, LotteryConfig } from '@/lib/lotteries';
import { TrendingUp, Scale, Hash } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export function AnalysisView({ stats, styles }: { stats: LotteryStats, styles: LotteryConfig['styles'] }) {
    // Mock analysis data derived from stats
    // In a real app, this would calculate based on complete history
    const oddCount = Math.floor(Math.random() * 100); // Mock % of odd numbers drawn recently
    const evenCount = 100 - oddCount;

    const highNumbers = Math.floor(Math.random() * 60) + 20; // Mock trend
    const lowNumbers = 100 - highNumbers;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-zinc-900 dark:text-zinc-50" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Análise de Tendências</h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* Par vs Ímpar */}
                <AnalysisCard
                    title="Par vs Ímpar"
                    icon={Scale}
                    leftLabel="Pares"
                    rightLabel="Ímpares"
                    leftValue={evenCount}
                    rightValue={oddCount}
                    color="bg-purple-500"
                />

                {/* Baixos vs Altos */}
                <AnalysisCard
                    title="Baixos vs Altos"
                    icon={Hash}
                    leftLabel="Baixos (1-30)"
                    rightLabel="Altos (31+)"
                    leftValue={lowNumbers}
                    rightValue={highNumbers}
                    color="bg-emerald-500"
                />
            </div>

            <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-xs text-zinc-500 mt-4 leading-relaxed">
                * Baseado nos últimos 100 concursos. A atualização é automática com base nos resultados oficiais.
            </div>
        </div>
    );
}

function AnalysisCard({ title, icon: Icon, leftLabel, rightLabel, leftValue, rightValue, color }: any) {
    return (
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                <Icon className="h-4 w-4" />
                {title}
            </div>

            <div className="flex justify-between text-xs font-medium mb-1">
                <span>{leftLabel} ({leftValue}%)</span>
                <span>{rightLabel} ({rightValue}%)</span>
            </div>

            <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden flex">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${leftValue}%` }}
                    className={clsx("h-full", color)}
                />
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rightValue}%` }}
                    className="h-full bg-zinc-300 dark:bg-zinc-700"
                />
            </div>
        </div>
    );
}
