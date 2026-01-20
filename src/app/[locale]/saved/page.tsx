import { NavBar } from '@/components/NavBar';
import { Save } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function SavedPage() {
    const t = useTranslations('Navigation');
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black pb-24 flex flex-col items-center justify-center text-center p-6">
            <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-full mb-6">
                <Save className="h-12 w-12 text-zinc-400" />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
                {t('saved')}
            </h1>
            <p className="text-zinc-500 max-w-xs">
                Your generated predictions will appear here. Start by generating some candidates!
            </p>

            <NavBar />
        </div>
    );
}
