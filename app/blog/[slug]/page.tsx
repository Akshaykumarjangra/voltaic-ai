import Link from 'next/link'
import { PublicNavbar } from '@/components/navbar'
import { Calendar, Clock, ArrowLeft, Lock, TrendingUp } from 'lucide-react'
import { notFound } from 'next/navigation'

// Blog posts data - in production, this would come from a CMS or database
const blogPosts: Record<string, {
    title: string
    date: string
    readTime: string
    category: string
    content: JSX.Element
    relatedMaterials: Array<{ name: string; capacity: string; voltage: string }>
}> = {
    'sodium-ion-overtaking-lithium-2026': {
        title: 'Why Sodium-Ion is Overtaking Lithium in 2026',
        date: '2026-01-15',
        readTime: '8 min read',
        category: 'Technology Trends',
        content: (
            <>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    The battery industry is witnessing a seismic shift as sodium-ion technology moves from laboratory curiosity to commercial reality. With global lithium prices soaring and supply chain vulnerabilities exposed, researchers and manufacturers are turning to sodium—the sixth most abundant element on Earth.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">The Economics Driving Change</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Sodium-ion batteries offer a compelling value proposition: manufacturing costs are projected to be 30-40% lower than lithium-ion equivalents by 2027. This isn't just about raw material prices—sodium-ion chemistries allow the use of aluminum current collectors instead of expensive copper, further reducing costs.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">Performance Breakthroughs</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Recent advances in Prussian Blue analogues and layered oxide cathodes have pushed energy densities beyond 160 Wh/kg—making sodium-ion viable for electric vehicles, grid storage, and consumer electronics. While still trailing lithium-ion's 250+ Wh/kg, the gap is narrowing rapidly.
                </p>

                <div className="bg-teal-500/10 border border-teal-500/30 rounded-xl p-6 my-8">
                    <p className="text-teal-300 font-semibold mb-2">💡 Key Insight</p>
                    <p className="text-slate-300">
                        Sodium-ion batteries excel in cold weather performance, maintaining over 90% capacity at -20°C compared to lithium-ion's 60-70%. This makes them ideal for Nordic EV markets and renewable energy storage in cold climates.
                    </p>
                </div>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">The Road Ahead</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Major manufacturers including CATL, BYD, and Northvolt have announced gigafactory-scale sodium-ion production by 2027. Industry analysts predict sodium-ion will capture 15-20% of the global battery market by 2030, primarily in stationary storage and entry-level EVs.
                </p>
            </>
        ),
        relatedMaterials: [
            { name: 'Na3V2(PO4)3 Cathode', capacity: '117 mAh/g', voltage: '3.4 V' },
            { name: 'Prussian Blue Na-Fe-Mn', capacity: '150 mAh/g', voltage: '3.2 V' },
        ]
    },
    'top-5-high-voltage-cathodes-evs': {
        title: 'Top 5 High-Voltage Cathodes for EVs',
        date: '2026-01-12',
        readTime: '6 min read',
        category: 'EV Technology',
        content: (
            <>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    As the EV revolution accelerates, the race for energy density leadership has become the defining challenge in battery technology. High-voltage cathodes—operating above 4.5V—represent the cutting edge of this pursuit, promising to unlock 300+ Wh/kg energy densities.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">1. Nickel-Rich NCM 9-0.5-0.5</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    With 90% nickel content, this cathode delivers exceptional capacity (200+ mAh/g) but demands sophisticated coating technologies to mitigate surface degradation at high voltages.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">2. Cobalt-Free LNMO Spinel</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Operating at 4.7V, LiNi0.5Mn1.5O4 offers cost advantages and thermal stability, though electrolyte compatibility remains a challenge.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">3. Lithium-Rich Layered Oxides</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    These materials can achieve 250+ mAh/g capacity but suffer from voltage fade during cycling—a problem researchers are actively solving through dopant engineering.
                </p>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6 my-8">
                    <p className="text-purple-300 font-semibold mb-2">⚡ Performance Note</p>
                    <p className="text-slate-300">
                        High-voltage cathodes require next-generation electrolytes with oxidative stability above 4.5V. Fluorinated solvents and ionic liquids are leading candidates.
                    </p>
                </div>
            </>
        ),
        relatedMaterials: [
            { name: 'NCM 9-0.5-0.5', capacity: '210 mAh/g', voltage: '4.3 V' },
            { name: 'LNMO Spinel', capacity: '147 mAh/g', voltage: '4.7 V' },
        ]
    },
    'understanding-dendrite-formation-solid-state': {
        title: 'Understanding Dendrite Formation in Solid State Batteries',
        date: '2026-01-08',
        readTime: '10 min read',
        category: 'Battery Science',
        content: (
            <>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    Solid-state batteries promise a revolution in safety and energy density, but lithium dendrites—needle-like metal structures that can pierce separators—remain the Achilles' heel of this technology. Understanding the physics behind dendrite growth is critical to commercialization.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">The Physics of Dendrite Nucleation</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Dendrites form when lithium ions preferentially deposit at surface irregularities during charging. In solid electrolytes, mechanical stresses and interfacial defects create local regions of high current density, accelerating dendritic growth.
                </p>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">Material Solutions</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Garnet-type solid electrolytes (Li7La3Zr2O12) show promise due to their high shear modulus, which can mechanically suppress dendrites. However, achieving intimate contact between solid electrolyte and electrodes remains challenging.
                </p>

                <div className="bg-teal-500/10 border border-teal-500/30 rounded-xl p-6 my-8">
                    <p className="text-teal-300 font-semibold mb-2">🔬 Research Frontier</p>
                    <p className="text-slate-300">
                        Stack pressure optimization is critical—too low allows voids where dendrites nucleate, too high causes mechanical failure. The sweet spot is typically 1-5 MPa depending on the solid electrolyte chemistry.
                    </p>
                </div>

                <h2 className="text-3xl font-bold text-slate-200 mt-12 mb-4">Commercial Timeline</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                    Leading manufacturers project solid-state EV batteries by 2028-2030, but dendrite mitigation must be solved at scale. Hybrid approaches using semi-solid or gel electrolytes may bridge the gap.
                </p>
            </>
        ),
        relatedMaterials: [
            { name: 'LLZO Garnet Electrolyte', capacity: 'N/A', voltage: '~0V vs Li/Li+' },
            { name: 'Lithium Metal Anode', capacity: '3860 mAh/g', voltage: '0 V' },
        ]
    }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = blogPosts[params.slug]

    if (!post) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <article className="max-w-4xl mx-auto px-4 py-16">
                {/* Back Button */}
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Research
                </Link>

                {/* Header */}
                <header className="mb-12">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                        <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 border border-teal-500/50">
                            {post.category}
                        </span>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-slate-100 to-slate-400 mb-6">
                        {post.title}
                    </h1>
                </header>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none mb-16">
                    {post.content}
                </div>

                {/* Related Materials - THE CONVERSION TRAP */}
                <div className="backdrop-blur-xl bg-gradient-to-r from-teal-500/10 to-purple-500/10 border border-teal-500/30 rounded-2xl p-8 mb-12">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h3 className="text-2xl font-bold text-slate-200 mb-2">
                                Related Battery Materials
                            </h3>
                            <p className="text-slate-400">
                                Explore the materials discussed in this article
                            </p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-teal-400" />
                    </div>

                    <div className="space-y-4 mb-6">
                        {post.relatedMaterials.map((material, idx) => (
                            <div
                                key={idx}
                                className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between"
                            >
                                <div>
                                    <h4 className="font-bold text-slate-200">{material.name}</h4>
                                </div>
                                <div className="flex gap-6 text-sm">
                                    <div className="text-center">
                                        <div className="text-slate-500 font-mono">Capacity</div>
                                        <div className="text-teal-400 font-bold blur-sm select-none">
                                            {material.capacity}
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-slate-500 font-mono">Voltage</div>
                                        <div className="text-cyan-400 font-bold blur-sm select-none">
                                            {material.voltage}
                                        </div>
                                    </div>
                                    <Lock className="w-5 h-5 text-teal-400 self-center" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/signup"
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg"
                    >
                        <Lock className="w-5 h-5" />
                        Unlock Full Material Data
                    </Link>
                </div>

                {/* Newsletter CTA */}
                <div className="text-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-slate-200 mb-4">
                        Stay Updated on Battery Innovation
                    </h3>
                    <p className="text-slate-400 mb-6">
                        Get weekly insights delivered to your inbox
                    </p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/50 font-bold rounded-full transition-all"
                    >
                        Subscribe to Newsletter
                    </Link>
                </div>
            </article>
        </div>
    )
}

// Generate static params for the blog posts
export async function generateStaticParams() {
    return Object.keys(blogPosts).map((slug) => ({
        slug,
    }))
}
