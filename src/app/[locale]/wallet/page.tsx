'use client';

import { NavBar } from '@/components/NavBar';
import { ChevronLeft, Wallet, History, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function WalletPage({ params }: { params: { locale: string } }) {
    const t = useTranslations('Wallet');

    return (
        <div className="min-h-screen bg-background text-foreground pb-32">
            <header className="px-4 py-6 flex items-center gap-4 sticky top-0 bg-background/80 backdrop-blur-md z-10">
                <Link href={`/`} className="p-2 -ml-2 text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft className="h-6 w-6" />
                </Link>
                <h1 className="font-bold text-lg text-white">{t('title')}</h1>
            </header>

            <main className="px-6 space-y-6">
                {/* Simplified Banner */}
                <div className="bg-gradient-to-br from-[#1e231e] to-black p-6 rounded-[2rem] border border-white/5 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <Trophy className="h-32 w-32 text-yellow-500" />
                    </div>

                    <div className="relative z-10">
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Total Simulations</p>
                        <h2 className="text-4xl font-bold mb-2 text-white">24</h2>
                        <p className="text-green-500 text-sm font-bold">Potential Hits: 12</p>
                    </div>
                </div>

                {/* History */}
                <div>
                    <div className="flex items-center gap-2 mb-4 text-white font-bold">
                        <History className="h-4 w-4 text-primary" />
                        <h3>{t('recent_simulations')}</h3>
                    </div>

                    <div className="space-y-3">
                        {/* Mock Items */}
                        <div className="bg-[#1e231e] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xs">MS</div>
                                <div>
                                    <p className="text-sm font-bold text-white">Mega Sena</p>
                                    <p className="text-[10px] text-zinc-500">Yesterday, 14:30</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-zinc-500">{t('loss')}</p>
                                <p className="text-[10px] text-zinc-600">0 {t('hits')}</p>
                            </div>
                        </div>

                        <div className="bg-[#1e231e] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center font-bold text-xs">LF</div>
                                <div>
                                    <p className="text-sm font-bold text-white">Lotofácil</p>
                                    <p className="text-[10px] text-zinc-500">Yesterday, 10:15</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-green-500">{t('win')}</p>
                                <p className="text-[10px] text-zinc-500">11 {t('hits')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <NavBar />
        </div>
    );
}
