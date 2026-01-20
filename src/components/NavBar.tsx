'use client';

import { Home, LayoutGrid, Wallet, User, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export function NavBar() {
    // const t = useTranslations('Navigation');
    const pathname = usePathname();
    const locale = pathname.split('/')[1] || 'en';

    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
            <div className="bg-[#1e231e] rounded-full px-6 py-3 flex items-center justify-between shadow-2xl border border-white/5 backdrop-blur-md">
                <NavLink icon={Home} label="" href={`/${locale}`} active={pathname === `/${locale}`} />
                <NavLink icon={LayoutGrid} label="" href={`/${locale}/saved`} active={pathname.includes('/saved')} />

                {/* FAB */}
                <div className="-mt-8">
                    <Link href={`/${locale}/generate`} className="flex items-center justify-center p-4 rounded-full bg-primary text-[#0f120f] shadow-[0_0_20px_rgba(74,255,5,0.4)] transition-transform active:scale-95 border-4 border-[#0f120f]">
                        <Plus className="h-8 w-8" />
                    </Link>
                </div>

                <NavLink icon={Wallet} label="" href={`/${locale}/wallet`} active={pathname.includes('/wallet')} />
                <NavLink icon={User} label="" href={`/${locale}/settings`} active={pathname.includes('/settings')} />
            </div>
        </nav>
    );
}

function NavLink({ icon: Icon, label, href, active }: { icon: any, label: string, href: string, active: boolean }) {
    return (
        <Link href={href} className={clsx(
            "p-2 transition-colors relative group",
            active ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
        )}>
            <Icon className="h-6 w-6" />
            {active && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
        </Link>
    );
}
