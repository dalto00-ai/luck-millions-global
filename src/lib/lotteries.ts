
export type LotteryType = string;

export interface LotteryConfig {
    id: LotteryType;
    name: string;
    country: string;
    region: 'BR' | 'US' | 'EU' | 'LATAM' | 'ASIA' | 'OCEANIA' | 'AFRICA' | 'ME';
    range: [number, number]; // [min, max]
    pickCount: number;
    styles: {
        bg: string;
        text: string;
        border: string;
        gradient: string;
    };
}

export interface LotteryStats {
    hotNumbers: number[];
    coldNumbers: number[];
    lastResult?: number[];
    nextDrawDate?: string;
    jackpot?: string;
}

export interface Lottery extends LotteryConfig {
    stats: LotteryStats;
}

const COMMON_STYLES = {
    emerald: { bg: 'bg-emerald-500', text: 'text-emerald-600', border: 'border-emerald-500', gradient: 'from-emerald-600' },
    purple: { bg: 'bg-purple-600', text: 'text-purple-600', border: 'border-purple-600', gradient: 'from-purple-600' },
    blue: { bg: 'bg-blue-600', text: 'text-blue-600', border: 'border-blue-600', gradient: 'from-blue-600' },
    red: { bg: 'bg-red-600', text: 'text-red-600', border: 'border-red-600', gradient: 'from-red-600' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-600', border: 'border-yellow-500', gradient: 'from-yellow-500' },
    orange: { bg: 'bg-orange-500', text: 'text-orange-600', border: 'border-orange-500', gradient: 'from-orange-500' },
    pink: { bg: 'bg-pink-500', text: 'text-pink-600', border: 'border-pink-500', gradient: 'from-pink-500' },
    cyan: { bg: 'bg-cyan-500', text: 'text-cyan-600', border: 'border-cyan-500', gradient: 'from-cyan-500' },
    indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', border: 'border-indigo-600', gradient: 'from-indigo-600' },
    teal: { bg: 'bg-teal-600', text: 'text-teal-600', border: 'border-teal-600', gradient: 'from-teal-600' },
    black: { bg: 'bg-zinc-800', text: 'text-zinc-600', border: 'border-zinc-700', gradient: 'from-zinc-700' },
};

function mockStats(min: number, max: number, pick: number): LotteryStats {
    const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return {
        hotNumbers: shuffled.slice(0, 5).sort((a, b) => a - b),
        coldNumbers: shuffled.slice(5, 10).sort((a, b) => a - b),
        lastResult: shuffled.slice(10, 10 + pick).sort((a, b) => a - b),
        nextDrawDate: '2026-01-21',
        jackpot: 'Accumulated'
    };
}

export const LOTTERIES: Lottery[] = [
    // --- BRASIL ---
    { id: 'mega-sena', name: 'Mega Sena', country: 'Brasil', region: 'BR', range: [1, 60], pickCount: 6, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 60, 6), jackpot: 'R$ 35.000.000' } },
    { id: 'lotofacil', name: 'Lotofácil', country: 'Brasil', region: 'BR', range: [1, 25], pickCount: 15, styles: COMMON_STYLES.purple, stats: { ...mockStats(1, 25, 15), jackpot: 'R$ 1.700.000' } },
    { id: 'quina', name: 'Quina', country: 'Brasil', region: 'BR', range: [1, 80], pickCount: 5, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 80, 5), jackpot: 'R$ 8.000.000' } },
    { id: 'lotomania', name: 'Lotomania', country: 'Brasil', region: 'BR', range: [0, 99], pickCount: 50, styles: COMMON_STYLES.orange, stats: { ...mockStats(0, 99, 20), jackpot: 'R$ 500.000' } },
    { id: 'timemania', name: 'Timemania', country: 'Brasil', region: 'BR', range: [1, 80], pickCount: 10, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 80, 10), jackpot: 'R$ 12.000.000' } },
    { id: 'dupla-sena', name: 'Dupla Sena', country: 'Brasil', region: 'BR', range: [1, 50], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 50, 6), jackpot: 'R$ 2.500.000' } },
    { id: 'dia-de-sorte', name: 'Dia de Sorte', country: 'Brasil', region: 'BR', range: [1, 31], pickCount: 7, styles: COMMON_STYLES.cyan, stats: { ...mockStats(1, 31, 7), jackpot: 'R$ 300.000' } },
    { id: 'milionaria', name: '+Milionária', country: 'Brasil', region: 'BR', range: [1, 50], pickCount: 6, styles: COMMON_STYLES.teal, stats: { ...mockStats(1, 50, 6), jackpot: 'R$ 120.000.000' } },

    // --- USA & CANADA ---
    { id: 'powerball', name: 'Powerball', country: 'USA', region: 'US', range: [1, 69], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 69, 5), jackpot: '$ 214 Million' } },
    { id: 'mega-millions', name: 'Mega Millions', country: 'USA', region: 'US', range: [1, 70], pickCount: 6, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 70, 5), jackpot: '$ 450 Million' } },
    { id: 'lotto-max', name: 'Lotto Max', country: 'Canada', region: 'US', range: [1, 50], pickCount: 7, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 50, 7), jackpot: 'C$ 70 Million' } },
    { id: 'lotto-649', name: 'Lotto 6/49', country: 'Canada', region: 'US', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.indigo, stats: { ...mockStats(1, 49, 6), jackpot: 'C$ 5 Million' } },

    // --- EUROPE ---
    { id: 'euromillions', name: 'EuroMillions', country: 'Europe', region: 'EU', range: [1, 50], pickCount: 5, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 50, 5), jackpot: '€ 17 Million' } },
    { id: 'eurojackpot', name: 'Eurojackpot', country: 'Europe', region: 'EU', range: [1, 50], pickCount: 5, styles: COMMON_STYLES.orange, stats: { ...mockStats(1, 50, 5), jackpot: '€ 10 Million' } },
    { id: 'el-gordo-primitiva', name: 'El Gordo', country: 'Spain', region: 'EU', range: [1, 54], pickCount: 5, styles: COMMON_STYLES.red, stats: { ...mockStats(0, 54, 5), jackpot: '€ 5 Million' } },
    { id: 'la-primitiva', name: 'La Primitiva', country: 'Spain', region: 'EU', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 49, 6), jackpot: '€ 2 Million' } },
    { id: 'french-loto', name: 'French Loto', country: 'France', region: 'EU', range: [1, 49], pickCount: 5, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 49, 5), jackpot: '€ 3 Million' } },
    { id: 'german-lotto', name: 'Lotto 6aus49', country: 'Germany', region: 'EU', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 49, 6), jackpot: '€ 5 Million' } },
    { id: 'superenalotto', name: 'SuperEnalotto', country: 'Italy', region: 'EU', range: [1, 90], pickCount: 6, styles: COMMON_STYLES.orange, stats: { ...mockStats(1, 90, 6), jackpot: '€ 50 Million' } },
    { id: 'uk-lotto', name: 'UK Lotto', country: 'UK', region: 'EU', range: [1, 59], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 59, 6), jackpot: '£ 2 Million' } },
    { id: 'totoloto', name: 'Totoloto', country: 'Portugal', region: 'EU', range: [1, 49], pickCount: 5, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 49, 5), jackpot: '€ 1 Million' } },
    { id: 'irish-lotto', name: 'Irish Lotto', country: 'Ireland', region: 'EU', range: [1, 47], pickCount: 6, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 47, 6), jackpot: '€ 4 Million' } },

    // --- AFRICA ---
    { id: 'sa-lotto', name: 'Lotto', country: 'South Africa', region: 'AFRICA', range: [1, 52], pickCount: 6, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 52, 6), jackpot: 'R 3 Million' } },
    { id: 'sa-powerball', name: 'PowerBall', country: 'South Africa', region: 'AFRICA', range: [1, 50], pickCount: 5, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 50, 5), jackpot: 'R 10 Million' } },
    { id: 'morocco-loto', name: 'Lotto', country: 'Morocco', region: 'AFRICA', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 49, 6), jackpot: 'DH 5 Million' } },
    { id: 'ghana-590', name: 'NLA 5/90', country: 'Ghana', region: 'AFRICA', range: [1, 90], pickCount: 5, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 90, 5), jackpot: 'GH₵ 100,000' } },
    { id: 'nigeria-baba', name: 'Baba Ijebu', country: 'Nigeria', region: 'AFRICA', range: [1, 90], pickCount: 5, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 90, 5), jackpot: '₦ 1 Million' } },
    { id: 'kenya-lotto', name: 'Kenya Lotto', country: 'Kenya', region: 'AFRICA', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 49, 6), jackpot: 'KSh 10 Million' } },
    { id: 'ivory-lonaci', name: 'LONACI', country: 'Ivory Coast', region: 'AFRICA', range: [1, 90], pickCount: 5, styles: COMMON_STYLES.orange, stats: { ...mockStats(1, 90, 5), jackpot: 'CFA 5 Million' } },

    // --- LATAM ---
    { id: 'melate', name: 'Melate', country: 'Mexico', region: 'LATAM', range: [1, 56], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 56, 6), jackpot: 'MX$ 30 Million' } },
    { id: 'chile-loto', name: 'Loto', country: 'Chile', region: 'LATAM', range: [1, 41], pickCount: 6, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 41, 6), jackpot: 'CL$ 1 Billion' } },
    { id: 'baloto', name: 'Baloto', country: 'Colombia', region: 'LATAM', range: [1, 43], pickCount: 5, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 43, 5), jackpot: 'CO$ 15 Billion' } },
    { id: 'la-tinka', name: 'La Tinka', country: 'Peru', region: 'LATAM', range: [1, 45], pickCount: 6, styles: COMMON_STYLES.pink, stats: { ...mockStats(1, 45, 6), jackpot: 'S/ 5 Million' } },
    { id: 'argentina-quini6', name: 'Quini 6', country: 'Argentina', region: 'LATAM', range: [0, 45], pickCount: 6, styles: COMMON_STYLES.cyan, stats: { ...mockStats(0, 45, 6), jackpot: '$ 500 Million' } },
    { id: '5-de-oro', name: '5 de Oro', country: 'Uruguay', region: 'LATAM', range: [1, 48], pickCount: 5, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 48, 5), jackpot: '$U 40 Million' } },

    // --- ASIA & OCEANIA ---
    { id: 'union-lotto', name: 'Union Lotto', country: 'China', region: 'ASIA', range: [1, 33], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 33, 6), jackpot: '¥ 5 Million' } },
    { id: 'loto-7', name: 'Loto 7', country: 'Japan', region: 'ASIA', range: [1, 37], pickCount: 7, styles: COMMON_STYLES.pink, stats: { ...mockStats(1, 37, 7), jackpot: '¥ 600 Million' } },
    { id: 'lotto-645-kr', name: 'Lotto 6/45', country: 'South Korea', region: 'ASIA', range: [1, 45], pickCount: 6, styles: COMMON_STYLES.emerald, stats: { ...mockStats(1, 45, 6), jackpot: '₩ 2 Billion' } },
    { id: 'mark-six', name: 'Mark Six', country: 'Hong Kong', region: 'ASIA', range: [1, 49], pickCount: 6, styles: COMMON_STYLES.purple, stats: { ...mockStats(1, 49, 6), jackpot: 'HK$ 8 Million' } },
    { id: 'vietlott-645', name: 'Mega 6/45', country: 'Vietnam', region: 'ASIA', range: [1, 45], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 45, 6), jackpot: '₫ 12 Billion' } },
    { id: 'thai-lottery', name: 'Thai Govt Lottery', country: 'Thailand', region: 'ASIA', range: [0, 9], pickCount: 6, styles: COMMON_STYLES.yellow, stats: { ...mockStats(0, 9, 6), jackpot: '฿ 6 Million' } },
    { id: 'oz-lotto', name: 'Oz Lotto', country: 'Australia', region: 'OCEANIA', range: [1, 47], pickCount: 7, styles: COMMON_STYLES.yellow, stats: { ...mockStats(1, 47, 7), jackpot: 'AU$ 5 Million' } },
    { id: 'powerball-au', name: 'Powerball AU', country: 'Australia', region: 'OCEANIA', range: [1, 35], pickCount: 7, styles: COMMON_STYLES.indigo, stats: { ...mockStats(1, 35, 7), jackpot: 'AU$ 20 Million' } },
    { id: 'lotto-nz', name: 'Lotto NZ', country: 'New Zealand', region: 'OCEANIA', range: [1, 40], pickCount: 6, styles: COMMON_STYLES.orange, stats: { ...mockStats(1, 40, 6), jackpot: 'NZ$ 1 Million' } },

    // --- MIDDLE EAST (New Region ME) ---
    { id: 'israel-lotto', name: 'Lotto', country: 'Israel', region: 'ME', range: [1, 37], pickCount: 6, styles: COMMON_STYLES.blue, stats: { ...mockStats(1, 37, 6), jackpot: '₪ 10 Million' } },
    { id: 'mahzooz', name: 'Mahzooz', country: 'UAE', region: 'ME', range: [1, 49], pickCount: 5, styles: COMMON_STYLES.purple, stats: { ...mockStats(1, 49, 5), jackpot: 'AED 10 Million' } },
    { id: 'loto-libanais', name: 'Loto Libanais', country: 'Lebanon', region: 'ME', range: [1, 42], pickCount: 6, styles: COMMON_STYLES.red, stats: { ...mockStats(1, 42, 6), jackpot: 'LBP 1 Billion' } },
];
