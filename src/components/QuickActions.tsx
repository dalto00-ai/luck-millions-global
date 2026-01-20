'use client';

import { Wand2, Receipt, BarChart2, Clover } from 'lucide-react';
import Link from 'next/link';

export function QuickActions({ locale }: { locale: string }) {
    const actions = [
        { icon: Wand2, label: 'Generate Palpites', href: `/${locale}/generate`, color: 'bg-green-500/10 text-green-500' },
        { icon: Receipt, label: 'Check Results', href: `/${locale}/results`, color: 'bg-blue-500/10 text-blue-500' },
        { icon: BarChart2, label: 'Statistics', href: `/${locale}/stats`, color: 'bg-purple-500/10 text-purple-500' },
        { icon: Clover, label: 'Lucky Numbers', href: `/${locale}/lucky`, color: 'bg-yellow-500/10 text-yellow-500' },
    ];

    return (
        <div className="px-6 mb-8">
            <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
                {actions.map((action) => (
                    <Link
                        key={action.label}
                        href={action.href}
                        className="bg-[#1e231e] p-4 rounded-2xl border border-white/5 hover:bg-[#252a25] transition-colors group"
                    >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${action.color} group-hover:scale-110 transition-transform`}>
                            <action.icon className="h-5 w-5" />
                        </div>
                        <span className="font-bold text-white text-sm block max-w-[80px] leading-tight">
                            {action.label}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
