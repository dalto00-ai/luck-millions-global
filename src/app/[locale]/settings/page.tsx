import { NavBar } from '@/components/NavBar';
import { Settings, Globe } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function SettingsPage() {
    const t = useTranslations('Navigation');
    return (
        <div className="min-h-screen bg-background text-foreground pb-24 p-6">
            <h1 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Settings className="h-6 w-6 text-white" />
                {t('settings')}
            </h1>

            <div className="space-y-6">
                <section>
                    <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Globe className="h-4 w-4" /> Language
                    </h2>
                    <div className="bg-[#1e231e] rounded-xl overflow-hidden shadow-sm border border-white/5">
                        <LanguageOption label="English" locale="en" flag="🇺🇸" />
                        <LanguageOption label="Português" locale="pt" flag="🇧🇷" />
                        <LanguageOption label="Español" locale="es" flag="🇪🇸" />
                        <LanguageOption label="Français" locale="fr" flag="🇫🇷" />
                        <LanguageOption label="Deutsch" locale="de" flag="🇩🇪" />
                        <LanguageOption label="Italiano" locale="it" flag="🇮🇹" />
                        <LanguageOption label="中文" locale="zh" flag="🇨🇳" />
                        <LanguageOption label="日本語" locale="ja" flag="🇯🇵" />
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-wide mb-4">About</h2>
                    <div className="bg-[#1e231e] rounded-xl p-4 shadow-sm border border-white/5">
                        <p className="text-sm text-zinc-400">
                            Version 1.0.0 <br />
                            AI Lottery Predictor
                        </p>
                    </div>
                </section>
            </div>

            <NavBar />
        </div>
    );
}

function LanguageOption({ label, locale, flag }: { label: string, locale: string, flag: string }) {
    return (
        <Link
            href={`/${locale}/settings`}
            className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
        >
            <div className="flex items-center gap-3">
                <span className="text-xl">{flag}</span>
                <span className="font-medium text-white">{label}</span>
            </div>
        </Link>
    );
}
