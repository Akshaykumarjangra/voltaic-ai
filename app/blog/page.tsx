import Link from 'next/link'
import { PublicNavbar } from '@/components/navbar'
import { Calendar, Clock, ArrowRight, TrendingUp, Zap, Battery } from 'lucide-react'

const blogPosts = [
    {
        slug: 'sodium-ion-overtaking-lithium-2026',
        title: 'Why Sodium-Ion is Overtaking Lithium in 2026',
        excerpt: 'Explore the revolutionary shift in battery technology as sodium-ion batteries emerge as the cost-effective, sustainable alternative to lithium-ion.',
        date: '2026-01-15',
        readTime: '8 min read',
        category: 'Technology Trends',
        icon: TrendingUp,
        gradient: 'from-blue-500 to-cyan-500',
    },
    {
        slug: 'top-5-high-voltage-cathodes-evs',
        title: 'Top 5 High-Voltage Cathodes for EVs',
        excerpt: 'Discover the cutting-edge cathode materials pushing the boundaries of energy density and enabling the next generation of electric vehicles.',
        date: '2026-01-12',
        readTime: '6 min read',
        category: 'EV Technology',
        icon: Zap,
        gradient: 'from-purple-500 to-pink-500',
    },
    {
        slug: 'understanding-dendrite-formation-solid-state',
        title: 'Understanding Dendrite Formation in Solid State Batteries',
        excerpt: 'Deep dive into the physics behind dendrite growth and the latest breakthroughs in solid-state battery safety and longevity.',
        date: '2026-01-08',
        readTime: '10 min read',
        category: 'Battery Science',
        icon: Battery,
        gradient: 'from-teal-500 to-green-500',
    },
]

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-7xl mx-auto px-4 py-16">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-500">
                            Battery Research
                        </span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">
                            Insights & Analysis
                        </span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Expert perspectives on the future of energy storage
                    </p>
                </div>

                {/* Featured Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {blogPosts.map((post) => {
                        const Icon = post.icon
                        return (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group relative block"
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/0 via-teal-500/0 to-teal-500/0 group-hover:via-teal-500/50 opacity-0 group-hover:opacity-100 transition duration-500 blur rounded-2xl"></div>

                                <article className="relative h-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                                    {/* Category Badge */}
                                    <div className="flex items-center justify-between mb-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${post.gradient} text-white`}>
                                            {post.category}
                                        </span>
                                        <Icon className="w-6 h-6 text-teal-400" />
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-teal-300 transition-colors">
                                        {post.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p className="text-slate-400 mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    {/* Meta Info */}
                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            <span>{new Date(post.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>

                                    {/* Read More */}
                                    <div className="mt-6 flex items-center gap-2 text-teal-400 font-semibold group-hover:gap-3 transition-all">
                                        Read Article
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                </article>
                            </Link>
                        )
                    })}
                </div>

                {/* CTA Section */}
                <div className="backdrop-blur-xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-2xl p-12 text-center">
                    <h2 className="text-3xl font-bold text-slate-200 mb-4">
                        Want to Dive Deeper?
                    </h2>
                    <p className="text-slate-400 mb-8">
                        Access our complete database with detailed material specifications
                    </p>
                    <Link
                        href="/database"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-teal-500/50"
                    >
                        Explore Database
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    )
}
