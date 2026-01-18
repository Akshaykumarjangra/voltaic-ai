import { validateBatteryData, BatteryMaterial } from '@/lib/validator';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { PublicNavbar } from '@/components/navbar';
import { ArrowLeft, ExternalLink, Download, Users, Calendar, Award, FileText, Beaker, Zap, TrendingUp } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

async function getData(): Promise<BatteryMaterial[]> {
    try {
        const dbPath = path.join(process.cwd(), 'database.json');
        if (!fs.existsSync(dbPath)) return [];
        const rawData = fs.readFileSync(dbPath, 'utf-8');
        const json = JSON.parse(rawData);
        return validateBatteryData(json);
    } catch (error) {
        console.error("Database Error:", error);
        return [];
    }
}

export default async function MaterialPage({ params }: { params: { slug: string } }) {
    const data = await getData();
    const material = data.find(m => m.id === params.slug);

    if (!material) {
        notFound();
    }

    // Auth check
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

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Back Button */}
                <Link
                    href="/database"
                    className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Database
                </Link>

                {/* Material Header */}
                <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-200 mb-4">
                        {material.Material_Name}
                    </h1>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {material.peer_reviewed && (
                            <span className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/50 rounded-full text-xs font-bold flex items-center gap-1">
                                <Award className="w-3 h-3" />
                                Peer Reviewed
                            </span>
                        )}
                        {material.cell_type && material.cell_type !== 'unknown' && (
                            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/50 rounded-full text-xs font-bold">
                                {material.cell_type.toUpperCase()}
                            </span>
                        )}
                        {material.data_quality_score && (
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${material.data_quality_score >= 80
                                ? 'bg-teal-500/20 text-teal-300 border-teal-500/50'
                                : material.data_quality_score >= 60
                                    ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50'
                                    : 'bg-red-500/20 text-red-300 border-red-500/50'
                                }`}>
                                Quality: {material.data_quality_score}%
                            </span>
                        )}
                    </div>
                </div>

                {/* Publication Info Card */}
                {material.doi && (
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-slate-200 mb-2 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-teal-400" />
                                    Publication Information
                                </h2>
                            </div>
                            <div className="flex gap-2">
                                <a
                                    href={`https://doi.org/${material.doi}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/50 rounded-lg text-sm font-semibold transition-all flex items-center gap-1"
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    View DOI
                                </a>
                                <Link
                                    href={`/api/export/bibtex?id=${material.id}`}
                                    className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/50 rounded-lg text-sm font-semibold transition-all flex items-center gap-1"
                                >
                                    <Download className="w-3 h-3" />
                                    BibTeX
                                </Link>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <span className="text-slate-500 text-sm">DOI:</span>
                                <p className="text-slate-300 font-mono">{material.doi}</p>
                            </div>

                            {material.journal && material.journal !== 'N/A' && (
                                <div>
                                    <span className="text-slate-500 text-sm">Journal:</span>
                                    <p className="text-slate-300">{material.journal}</p>
                                </div>
                            )}

                            {material.publication_date && (
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-slate-500" />
                                    <span className="text-slate-300">{material.publication_date}</span>
                                </div>
                            )}

                            {material.authors && material.authors.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Users className="w-4 h-4 text-slate-500" />
                                        <span className="text-slate-500 text-sm">Authors:</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {material.authors.map((author, idx) => (
                                            <div key={idx} className="px-3 py-1 bg-slate-800 rounded-lg">
                                                <span className="text-slate-300 text-sm">{author.name}</span>
                                                {author.affiliation && (
                                                    <span className="text-slate-500 text-xs ml-2">({author.affiliation})</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {material.citation_count > 0 && (
                                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                                    <TrendingUp className="w-4 h-4 text-teal-400" />
                                    <span className="text-slate-300">
                                        Cited by <span className="font-bold text-teal-400">{material.citation_count}</span> publications
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Performance Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {material.Capacity_mAh_g && (
                        <div className="backdrop-blur-xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Zap className="w-5 h-5 text-teal-400" />
                                <span className="text-slate-400 text-sm">Capacity</span>
                            </div>
                            <p className="text-2xl font-bold text-teal-300">{material.Capacity_mAh_g} <span className="text-sm">mAh/g</span></p>
                        </div>
                    )}

                    {material.Voltage && (
                        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Zap className="w-5 h-5 text-purple-400" />
                                <span className="text-slate-400 text-sm">Voltage</span>
                            </div>
                            <p className="text-2xl font-bold text-purple-300">{material.Voltage} <span className="text-sm">V</span></p>
                        </div>
                    )}

                    {material.Cycle_Life && (
                        <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="w-5 h-5 text-green-400" />
                                <span className="text-slate-400 text-sm">Cycle Life</span>
                            </div>
                            <p className="text-2xl font-bold text-green-300">{material.Cycle_Life} <span className="text-sm">cycles</span></p>
                        </div>
                    )}
                </div>

                {/* LCA SUSTAINABILITY DASHBOARD */}
                {material.green_score !== undefined && isPro && (
                    <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-teal-500/30 rounded-2xl p-6 mb-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-200">Life Cycle Assessment (LCA)</h2>
                            {material.eco_label && (
                                <div>
                                    {/* Eco-label badge will be imported from client component */}
                                    <span className={`px-4 py-2 rounded-full flex items-center gap-2 font-bold text-sm ${material.eco_label === 'Eco-Friendly'
                                            ? 'bg-gradient-to-r from-teal-500/20 to-green-500/20 border border-teal-500/50 text-teal-300'
                                            : material.eco_label === 'Neutral'
                                                ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 text-yellow-300'
                                                : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/50 text-red-300'
                                        }`}>
                                        {material.eco_label}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left: Green Score Gauge - Will be client component */}
                            <div className="flex flex-col items-center justify-center p-6">
                                <div className="text-center mb-4">
                                    <div className="text-6xl font-bold text-teal-300 mb-2">{material.green_score}</div>
                                    <div className="text-slate-400">/ 100 Green Score</div>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                                    <div
                                        className={`h-full transition-all ${material.green_score > 75 ? 'bg-gradient-to-r from-teal-500 to-green-500' :
                                                material.green_score >= 40 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                                                    'bg-gradient-to-r from-red-500 to-rose-500'
                                            }`}
                                        style={{ width: `${material.green_score}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Right: CO2 Impact Estimate */}
                            <div className="space-y-4">
                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                                    <div className="text-slate-400 text-sm mb-2">Estimated CO₂ Impact</div>
                                    <div className={`text-xl font-bold ${material.green_score > 75 ? 'text-teal-300' :
                                            material.green_score >= 40 ? 'text-yellow-300' :
                                                'text-red-300'
                                        }`}>
                                        {material.green_score > 75 ? 'Low Carbon Footprint' :
                                            material.green_score >= 40 ? 'Moderate Carbon' :
                                                'High Carbon Impact'}
                                    </div>
                                    <div className="text-slate-500 text-sm mt-1">
                                        {material.green_score > 75 ? '<50 kg CO₂/kWh' :
                                            material.green_score >= 40 ? '50-100 kg CO₂/kWh' :
                                                '>100 kg CO₂/kWh'}
                                    </div>
                                </div>

                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                                    <div className="text-slate-400 text-sm mb-2">Sustainability Factors</div>
                                    <div className="space-y-2 text-sm">
                                        {material.Material_Name?.toLowerCase().includes('sodium') && (
                                            <div className="flex items-center gap-2 text-teal-300">
                                                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                                                Sodium-based chemistry
                                            </div>
                                        )}
                                        {material.title?.toLowerCase().includes('recycl') && (
                                            <div className="flex items-center gap-2 text-teal-300">
                                                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                                                Recyclable materials
                                            </div>
                                        )}
                                        {material.Material_Name?.toLowerCase().includes('cobalt') && (
                                            <div className="flex items-center gap-2 text-red-300">
                                                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                                Contains cobalt
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {!isPro && material.green_score !== undefined && (
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-200 mb-2">🌱 LCA Dashboard Available</h3>
                            <p className="text-slate-400 mb-4">
                                Unlock full sustainability insights including green scoring, CO₂ impact analysis, and lifecycle assessment.
                            </p>
                            <Link
                                href="/pricing"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white rounded-full font-bold transition-all transform hover:scale-105"
                            >
                                Upgrade to Pro
                            </Link>
                        </div>
                    </div>
                )}

                {/* Experimental Conditions */}
                {(material.test_temperature || material.electrolyte || material.c_rate) && (
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                        <h2 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
                            <Beaker className="w-5 h-5 text-cyan-400" />
                            Experimental Conditions
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {material.test_temperature && (
                                <div>
                                    <span className="text-slate-500 text-sm">Test Temperature:</span>
                                    <p className="text-slate-300">{material.test_temperature}°C</p>
                                </div>
                            )}
                            {material.electrolyte && material.electrolyte !== 'N/A' && (
                                <div>
                                    <span className="text-slate-500 text-sm">Electrolyte:</span>
                                    <p className="text-slate-300">{material.electrolyte}</p>
                                </div>
                            )}
                            {material.c_rate && (
                                <div>
                                    <span className="text-slate-500 text-sm">C-Rate:</span>
                                    <p className="text-slate-300">{material.c_rate}</p>
                                </div>
                            )}
                            {material.current_density_mA_cm2 && (
                                <div>
                                    <span className="text-slate-500 text-sm">Current Density:</span>
                                    <p className="text-slate-300">{material.current_density_mA_cm2} mA/cm²</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Material Details */}
                {(material.synthesis_method || material.morphology) && (
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-slate-200 mb-4">Material Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {material.synthesis_method && material.synthesis_method !== 'N/A' && (
                                <div>
                                    <span className="text-slate-500 text-sm">Synthesis Method:</span>
                                    <p className="text-slate-300">{material.synthesis_method}</p>
                                </div>
                            )}
                            {material.morphology && (
                                <div>
                                    <span className="text-slate-500 text-sm">Morphology:</span>
                                    <p className="text-slate-300">{material.morphology}</p>
                                </div>
                            )}
                            {material.purity && (
                                <div>
                                    <span className="text-slate-500 text-sm">Purity:</span>
                                    <p className="text-slate-300">{material.purity}</p>
                                </div>
                            )}
                            {material.particle_size && (
                                <div>
                                    <span className="text-slate-500 text-sm">Particle Size:</span>
                                    <p className="text-slate-300">{material.particle_size}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
