import { validateBatteryData, BatteryMaterial } from '@/lib/validator'
import { Search, Lock, Database, TrendingUp, Zap, Shield, ArrowRight, Building2, CheckCircle } from 'lucide-react'
import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { PublicNavbar } from '@/components/navbar'

// Force dynamic for auth checks
export const dynamic = 'force-dynamic'

async function getData(): Promise<BatteryMaterial[]> {
    try {
        const dbPath = path.join(process.cwd(), 'database.json')
        if (!fs.existsSync(dbPath)) return []
        const rawData = fs.readFileSync(dbPath, 'utf-8')
        const json = JSON.parse(rawData)
        return validateBatteryData(json)
    } catch (error) {
        console.error("Database Error:", error)
        return []
    }
}

export default async function LandingPage() {
    const data = await getData()
    const teaserData = data.slice(0, 5) // Show first 5 materials as teaser

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            {/* HERO SECTION */}
            <section className="relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>

                <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 text-center">
                    {/* Main Headline */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-slate-100 to-slate-400">
                            The World's Largest
                        </span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500">
                            Open Battery Database
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                        Access <span className="text-teal-400 font-bold">{data.length.toLocaleString()}+</span> validated electrochemical data points.
                        <br />
                        Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI-Enhanced Research</span>.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                        <Link
                            href="/database"
                            className="group relative px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold rounded-full transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-teal-500/50"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-500" />
                            <span className="relative flex items-center gap-2">
                                <Database className="w-5 h-5" />
                                Search Database (Free)
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>

                        <Link
                            href="/blog"
                            className="px-8 py-4 border-2 border-teal-500/50 hover:border-teal-400 text-teal-300 hover:text-teal-200 font-bold rounded-full transition-all hover:bg-teal-500/10 flex items-center gap-2"
                        >
                            Read the Research
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    {/* Stats Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="text-3xl font-bold text-teal-400 mb-2">{data.length.toLocaleString()}</div>
                            <div className="text-slate-400">Battery Materials</div>
                        </div>
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">AI-Powered</div>
                            <div className="text-slate-400">Data Validation</div>
                        </div>
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="text-3xl font-bold text-purple-400 mb-2">Open Access</div>
                            <div className="text-slate-400">Research Platform</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TEASER DATA GRID */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-200 mb-4">
                        Preview Our <span className="text-teal-400">Data Intelligence</span>
                    </h2>
                    <p className="text-slate-400 text-lg">
                        Unlock full access to capacity, voltage, and performance metrics
                    </p>
                </div>

                {/* Data Table Teaser */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-800">
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Material</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Type</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm relative">
                                        <Lock className="inline w-4 h-4 mr-2 text-teal-400" />
                                        Capacity (mAh/g)
                                    </th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm relative">
                                        <Lock className="inline w-4 h-4 mr-2 text-teal-400" />
                                        Voltage (V)
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {teaserData.map((item, idx) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-slate-800/50 hover:bg-teal-500/5 group transition-colors"
                                    >
                                        <td className="p-4">
                                            <Link href="/signup" className="block font-semibold text-slate-200 hover:text-teal-300 transition-colors">
                                                {item.Material_Name}
                                            </Link>
                                        </td>
                                        <td className="p-4">
                                            <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-mono">
                                                {item.Material_Name.includes('Cathode') ? 'Cathode' : item.Material_Name.includes('Anode') ? 'Anode' : 'Composite'}
                                            </span>
                                        </td>
                                        <td className="p-4 relative">
                                            <div className="blur-sm select-none bg-slate-800 inline-block px-4 py-1 rounded text-transparent">
                                                {item.Capacity_mAh_g || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="p-4 relative">
                                            <div className="blur-sm select-none bg-slate-800 inline-block px-4 py-1 rounded text-transparent">
                                                {item.Voltage || 'N/A'}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Unlock CTA Overlay */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent -mt-20 flex items-end justify-center pb-8">
                            <Link
                                href="/signup"
                                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold rounded-full transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-teal-500/50"
                            >
                                <Lock className="w-5 h-5" />
                                Unlock Full Database
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-teal-500/50 transition-all">
                        <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-teal-400" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-200 mb-3">Lightning Fast Search</h3>
                        <p className="text-slate-400">
                            AI-powered fuzzy search across all materials, compositions, and performance metrics.
                        </p>
                    </div>

                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-cyan-500/50 transition-all">
                        <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6 text-cyan-400" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-200 mb-3">Self-Healing Data</h3>
                        <p className="text-slate-400">
                            Our immune system automatically validates and corrects data inconsistencies.
                        </p>
                    </div>

                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                            <TrendingUp className="w-6 h-6 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-200 mb-3">Research Insights</h3>
                        <p className="text-slate-400">
                            Access peer-reviewed research and cutting-edge analysis on battery technology.
                        </p>
                    </div>
                </div>
            </section>

            {/* SOCIAL PROOF */}
            <section className="max-w-7xl mx-auto px-4 py-16 mb-16">
                <div className="text-center mb-12">
                    <p className="text-slate-500 text-sm font-mono mb-8">TRUSTED BY RESEARCHERS AT</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
                        <div className="flex items-center gap-2">
                            <Building2 className="w-8 h-8 text-slate-400" />
                            <span className="text-2xl font-bold text-slate-400">MIT</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Building2 className="w-8 h-8 text-slate-400" />
                            <span className="text-2xl font-bold text-slate-400">Stanford</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Building2 className="w-8 h-8 text-slate-400" />
                            <span className="text-2xl font-bold text-slate-400">IIT</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Building2 className="w-8 h-8 text-slate-400" />
                            <span className="text-2xl font-bold text-slate-400">Oxford</span>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center backdrop-blur-xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-2xl p-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-200 mb-4">
                        Join 5,000+ Battery Engineers
                    </h2>
                    <p className="text-slate-400 text-lg mb-8">
                        Start exploring the future of energy storage today
                    </p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold rounded-full text-lg transition-all transform hover:scale-105 shadow-lg shadow-teal-500/50"
                    >
                        <CheckCircle className="w-6 h-6" />
                        Get Started Free
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                </div>
            </section>
        </div>
    )
}
