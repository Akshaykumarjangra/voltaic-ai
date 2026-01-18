import { validateBatteryData, BatteryMaterial } from '@/lib/validator';
import { Search, Lock } from 'lucide-react';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { PublicNavbar } from '@/components/navbar';

// Force dynamic to ensure we see new database updates and check auth
export const dynamic = 'force-dynamic';

async function getData(): Promise<BatteryMaterial[]> {
    try {
        const dbPath = path.join(process.cwd(), 'database.json');
        if (!fs.existsSync(dbPath)) return [];

        const rawData = fs.readFileSync(dbPath, 'utf-8');
        const json = JSON.parse(rawData);
        // IMMUNE SYSTEM: Validate and Heal
        return validateBatteryData(json);
    } catch (error) {
        console.error("Database Error:", error);
        return [];
    }
}

export default async function DatabasePage({ searchParams }: {
    searchParams: {
        q?: string;
        page?: string;
        eco_filter?: string;
        green_min?: string;
        green_max?: string;
    }
}) {
    const data = await getData();
    const query = searchParams.q?.toLowerCase() || '';
    const currentPage = parseInt(searchParams.page || '1', 10);
    const ecoFilter = searchParams.eco_filter || 'all';
    const greenMin = parseInt(searchParams.green_min || '0');
    const greenMax = parseInt(searchParams.green_max || '100');
    const ITEMS_PER_PAGE = 12;

    // Auth & Tier Check
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    let isPro = false;
    if (user) {
        const { data: profile } = await supabase
            .from('profiles')
            .select('subscription_tier')
            .eq('id', user.id)
            .single();
        isPro = profile?.subscription_tier === 'pro';
    }

    const { KnowledgeEngine } = await import('@/lib/search');
    const engine = new KnowledgeEngine(data);

    // Text search filter
    const textFiltered = query
        ? engine.telepathicSearch(query)
        : data;

    // Eco-filter logic
    const filtered = textFiltered.filter(material => {
        if (!material.green_score && ecoFilter !== 'all') return false;

        // Range filter
        if (material.green_score !== undefined) {
            if (material.green_score < greenMin || material.green_score > greenMax) {
                return false;
            }
        }

        // Label filter
        if (ecoFilter === 'eco-friendly') return material.green_score && material.green_score > 75;
        if (ecoFilter === 'neutral') return material.green_score && material.green_score >= 40 && material.green_score <= 75;
        if (ecoFilter === 'hazard') return material.green_score && material.green_score < 40;

        return true;
    });

    // Calculate eco stats
    const ecoStats = {
        total: data.length,
        ecoFriendly: data.filter(m => m.green_score && m.green_score > 75).length,
        neutral: data.filter(m => m.green_score && m.green_score >= 40 && m.green_score <= 75).length,
        hazard: data.filter(m => m.green_score && m.green_score < 40).length,
        avgScore: data.filter(m => m.green_score).reduce((sum, m) => sum + (m.green_score || 0), 0) /
            data.filter(m => m.green_score).length || 0,
    };

    // Pagination calculation
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
                {/* HERO SECTION */}
                <section className="text-center space-y-6 pt-12">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-500">
                        Voltaic<span className="text-teal-400">AI</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-2xl mx-auto font-light">
                        The <span className="text-teal-400/80">Self-Healing</span> Database of Battery Physics.
                    </p>

                    {/* SEARCH BAR */}
                    <div className="relative max-w-xl mx-auto group">
                        <div className="absolute -inset-1 bg-teal-500/20 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                        <form className="relative flex items-center bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-full px-6 py-4 shadow-2xl">
                            <Search className="w-6 h-6 text-slate-500 mr-4" />
                            <input
                                name="q"
                                defaultValue={query}
                                type="text"
                                placeholder="Search materials (e.g. 'LFP', 'Lithium')..."
                                className="bg-transparent border-none outline-none text-slate-200 placeholder-slate-600 flex-1 text-lg font-mono focus:ring-0"
                                autoComplete="off"
                            />
                        </form>
                    </div>

                    {!user && (
                        <div className='mt-4'>
                            <Link href="/login" className="text-teal-400 hover:text-teal-300 underline decoration-dotted underline-offset-4">
                                Login to Initialize Network Connection
                            </Link>
                        </div>
                    )}
                </section>

                {/* ECO-FILTER SECTION */}
                <section className="mb-8">
                    {/* Stats Bar */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                            <div>
                                <div className="text-2xl font-bold text-slate-200">{ecoStats.total}</div>
                                <div className="text-slate-500 text-xs">Total Materials</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-teal-300">{ecoStats.ecoFriendly}</div>
                                <div className="text-slate-500 text-xs">Eco-Friendly</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-yellow-300">{ecoStats.neutral}</div>
                                <div className="text-slate-500 text-xs">Neutral</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-red-300">{ecoStats.hazard}</div>
                                <div className="text-slate-500 text-xs">Hazard Risk</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-cyan-300">{Math.round(ecoStats.avgScore)}</div>
                                <div className="text-slate-500 text-xs">Avg Green Score</div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}eco_filter=all`}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${ecoFilter === 'all'
                                ? 'bg-teal-500/30 text-teal-200 border-2 border-teal-500'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                                }`}
                        >
                            All Materials ({data.length})
                        </Link>
                        <Link
                            href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}eco_filter=eco-friendly`}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${ecoFilter === 'eco-friendly'
                                ? 'bg-teal-500/30 text-teal-200 border-2 border-teal-500'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                                }`}
                        >
                            🌱 Eco-Friendly ({ecoStats.ecoFriendly})
                        </Link>
                        <Link
                            href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}eco_filter=neutral`}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${ecoFilter === 'neutral'
                                ? 'bg-yellow-500/30 text-yellow-200 border-2 border-yellow-500'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                                }`}
                        >
                            ⚖️ Neutral ({ecoStats.neutral})
                        </Link>
                        <Link
                            href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}eco_filter=hazard`}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${ecoFilter === 'hazard'
                                ? 'bg-red-500/30 text-red-200 border-2 border-red-500'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                                }`}
                        >
                            ⚠️ Hazard Risk ({ecoStats.hazard})
                        </Link>
                    </div>
                </section>

                {/* BENTO GRID RESULTS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedData.map((item) => (
                        <div key={item.id} className="relative group">
                            <Link
                                href={isPro ? `/material/${item.id}` : '#'}
                                className={`group relative block h-full ${!isPro ? 'cursor-default' : ''}`}
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/0 via-teal-500/0 to-teal-500/0 group-hover:via-teal-500/50 opacity-0 group-hover:opacity-100 transition duration-500 blur rounded-2xl"></div>
                                <div className="relative h-full bg-slate-900/40 backdrop-blur-md border border-slate-800/60 p-6 rounded-2xl hover:bg-slate-900/60 transition duration-300 flex flex-col justify-between overflow-hidden">

                                    {/* BLUR OVERLAY FOR FREE USERS */}
                                    {!isPro && (
                                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <Link href={user ? "/upgrade" : "/login"} className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all flex items-center gap-2">
                                                <Lock className="w-4 h-4" />
                                                Unlock Data
                                            </Link>
                                        </div>
                                    )}

                                    <div>
                                        <div className="flex justify-between items-start mb-4 relative">
                                            <div className={`text-xs font-mono px-3 py-1 rounded-full border ${isPro ? 'bg-teal-950/30 text-teal-400 border-teal-900/50' : 'bg-slate-800 text-transparent border-slate-700 blur-sm select-none'}`}>
                                                {item.Capacity_mAh_g ? `${item.Capacity_mAh_g} mAh/g` : 'N/A'}
                                            </div>
                                            {item.green_score !== undefined && (
                                                <span className={`text-xs font-mono px-2 py-1 rounded-full ${item.green_score > 75 ? 'bg-teal-500/20 text-teal-300 border border-teal-500/50' :
                                                    item.green_score >= 40 ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50' :
                                                        'bg-red-500/20 text-red-300 border border-red-500/50'
                                                    }`}>
                                                    {item.green_score > 75 ? '🌱' : item.green_score >= 40 ? '⚖️' : '⚠️'} {item.green_score}
                                                </span>
                                            )}
                                            <span className={`text-xs font-mono ${isPro ? 'text-slate-500' : 'text-transparent blur-sm bg-slate-800 rounded'}`}>
                                                {item.Voltage ? `${item.Voltage}V` : ''}
                                            </span>
                                        </div>
                                        <h2 className="text-xl font-bold text-slate-200 mb-2 font-sans tracking-tight group-hover:text-teal-300 transition-colors">
                                            {item.Material_Name}
                                        </h2>
                                        <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                                            {item.title}
                                        </p>
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-slate-800/50 flex justify-between items-center text-xs text-slate-600 font-mono">
                                        <span>ID: {item.source_index}</span>
                                        {isPro && (
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">
                                                View Data →
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* PAGINATION CONTROLS */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-12 pb-8">
                        {currentPage === 1 ? (
                            <div className="px-4 py-2 rounded-lg font-mono text-sm bg-slate-900/40 text-slate-700 cursor-not-allowed border border-slate-800">
                                ← Prev
                            </div>
                        ) : (
                            <Link
                                href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}page=${Math.max(1, currentPage - 1)}`}
                                className="px-4 py-2 rounded-lg font-mono text-sm transition-all bg-slate-900/60 text-teal-400 hover:bg-teal-500/10 border border-slate-800 hover:border-teal-500/50"
                            >
                                ← Prev
                            </Link>
                        )}

                        <div className="flex gap-1">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                                const shouldShow =
                                    pageNum === 1 ||
                                    pageNum === totalPages ||
                                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1);

                                if (!shouldShow) {
                                    if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                                        return (
                                            <span key={pageNum} className="px-2 text-slate-600">
                                                ...
                                            </span>
                                        );
                                    }
                                    return null;
                                }

                                return (
                                    <Link
                                        key={pageNum}
                                        href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}page=${pageNum}`}
                                        className={`px-4 py-2 rounded-lg font-mono text-sm transition-all border ${currentPage === pageNum
                                            ? 'bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-lg shadow-teal-500/20'
                                            : 'bg-slate-900/40 text-slate-400 hover:bg-slate-900/60 hover:text-teal-300 border-slate-800 hover:border-teal-500/30'
                                            }`}
                                    >
                                        {pageNum}
                                    </Link>
                                );
                            })}
                        </div>

                        {currentPage === totalPages ? (
                            <div className="px-4 py-2 rounded-lg font-mono text-sm bg-slate-900/40 text-slate-700 cursor-not-allowed border border-slate-800">
                                Next →
                            </div>
                        ) : (
                            <Link
                                href={`/database?${query ? `q=${encodeURIComponent(query)}&` : ''}page=${Math.min(totalPages, currentPage + 1)}`}
                                className="px-4 py-2 rounded-lg font-mono text-sm transition-all bg-slate-900/60 text-teal-400 hover:bg-teal-500/10 border border-slate-800 hover:border-teal-500/50"
                            >
                                Next →
                            </Link>
                        )}
                    </div>
                )}

                {/* Results summary */}
                {totalItems > 0 && (
                    <div className="text-center text-slate-600 font-mono text-sm pb-4">
                        Showing {startIndex + 1}-{Math.min(endIndex, totalItems)} of {totalItems} materials
                    </div>
                )}

                {filtered.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-600 font-mono">No telemetry found in the void.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
