'use client';

import { LotteryCard } from '@/components/LotteryCard';
import { NavBar } from '@/components/NavBar';
import { NextDraws } from '@/components/NextDraws';
import { QuickActions } from '@/components/QuickActions';
import { LatestResults } from '@/components/LatestResults';
import { LOTTERIES } from '@/lib/lotteries';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import clsx from 'clsx';
import { Search } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Home() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const t = useTranslations('HomePage');
  const tCommon = useTranslations('Common');

  const [filterRegion, setFilterRegion] = useState<'All' | 'BR' | 'US' | 'EU' | 'LATAM' | 'ASIA' | 'OCEANIA' | 'AFRICA' | 'ME'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLotteries = LOTTERIES.filter(lottery => {
    const matchesRegion = filterRegion === 'All' || lottery.region === filterRegion;
    const matchesSearch = lottery.name.toLowerCase().includes(searchTerm.toLowerCase()) || lottery.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pb-32">
      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-0.5">
            <div className="w-full h-full rounded-full bg-black/10 backdrop-blur-sm flex items-center justify-center text-white font-bold">
              G
            </div>
          </div>
          <div>
            <p className="text-xs text-zinc-400">Welcome,</p>
            <h1 className="text-lg font-bold text-white">User</h1>
          </div>
        </div>
        <button className="p-2 rounded-full bg-[#1e231e] border border-white/5 relative hover:bg-white/5 transition-colors">
          <div className="h-2 w-2 rounded-full bg-red-500 absolute top-2 right-2 border-2 border-[#1e231e]" />
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0-7 3-9 3-9H3s3 2 3 9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="px-6 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {['All', 'BR', 'US', 'EU', 'AFRICA', 'ME', 'LATAM', 'ASIA', 'OCEANIA'].map((region) => (
            <button
              key={region}
              onClick={() => setFilterRegion(region as any)}
              className={clsx(
                "rounded-full px-5 py-2 text-xs font-bold transition-all whitespace-nowrap border",
                filterRegion === region
                  ? "bg-white text-black border-white"
                  : "bg-[#1e231e] text-zinc-500 border-white/5 hover:border-white/20 hover:text-white"
              )}
            >
              {region === 'All' ? 'Global' : region}
            </button>
          ))}
        </div>
      </div>

      <main>
        {filterRegion === 'All' && !searchTerm && (
          <>
            <NextDraws locale={locale} />
            <QuickActions locale={locale} />
            <LatestResults />
          </>
        )}

        <div className="px-6 mt-8">
          <h2 className="text-lg font-bold text-white mb-4">
            {searchTerm ? 'Search Results' : (filterRegion === 'All' ? tCommon('all_lotteries') : `${filterRegion} Lotteries`)}
          </h2>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder={tCommon('search')}
              className="w-full rounded-2xl bg-[#1e231e] border border-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-primary/50 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            {filteredLotteries.map((lottery) => (
              <LotteryCard key={lottery.id} lottery={lottery} />
            ))}
            {filteredLotteries.length === 0 && (
              <div className="text-center py-12 text-zinc-500 text-sm">
                {tCommon('no_results')}
              </div>
            )}
          </div>
        </div>
      </main>

      <NavBar />
    </div>
  );
}
