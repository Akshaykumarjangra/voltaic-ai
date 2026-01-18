import { PublicNavbar } from '@/components/navbar';
import Link from 'next/link';
import { Check, Zap, Database, TrendingUp, Sparkles, Leaf } from 'lucide-react';

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-6xl mx-auto px-4 py-16">
                {/* Hero */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500 mb-4">
                        Unlock Full Battery Intelligence
                    </h1>
                    <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                        Access 10,000+ validated electrochemical data points, LCA scoring, and AI-powered insights.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {/* Free Tier */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-slate-300 mb-2">Free Access</h3>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-4xl font-bold text-slate-200">₹0</span>
                                <span className="text-slate-500">/forever</span>
                            </div>
                            <p className="text-slate-400">Perfect for browsing and discovery</p>
                        </div>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-300">Search 10,000+ materials</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-300">View material names & categories</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-300">Limited eco-score visibility</span>
                            </li>
                            <li className="flex items-start gap-3 opacity-50">
                                <span className="text-slate-600">🔒 Blurred capacity & voltage data</span>
                            </li>
                            <li className="flex items-start gap-3 opacity-50">
                                <span className="text-slate-600">🔒 No LCA dashboards</span>
                            </li>
                        </ul>

                        <Link
                            href="/database"
                            className="block w-full py-3 px-6 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-center font-semibold transition-all"
                        >
                            Browse Database
                        </Link>
                    </div>

                    {/* Pro Tier */}
                    <div className="relative backdrop-blur-xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border-2 border-teal-500/50 rounded-2xl p-8">
                        {/* Badge */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                            <span className="px-4 py-1 bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-sm font-bold rounded-full shadow-lg">
                                MOST POPULAR
                            </span>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-teal-300 mb-2 flex items-center gap-2">
                                <Sparkles className="w-6 h-6" />
                                Researcher Access
                            </h3>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-5xl font-bold text-teal-300">₹999</span>
                                <span className="text-slate-400">/lifetime</span>
                            </div>
                            <p className="text-slate-300">Full access to all battery intelligence</p>
                        </div>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200 font-semibold">Everything in Free, plus:</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Zap className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200">Unblurred capacity & voltage data</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Leaf className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200">Full LCA dashboards with eco-scoring</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Database className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200">Export citations (BibTeX)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <TrendingUp className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200">AI-powered material recommendations</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-200">Priority email support</span>
                            </li>
                        </ul>

                        <button
                            onClick={() => {
                                // Razorpay integration will go here
                                alert('Razorpay payment flow - To be integrated with your Razorpay account');
                            }}
                            className="block w-full py-4 px-6 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white rounded-xl text-center font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-teal-500/50"
                        >
                            Upgrade Now
                        </button>

                        <p className="text-center text-slate-400 text-sm mt-4">
                            One-time payment • Lifetime access • No subscriptions
                        </p>
                    </div>
                </div>

                {/* FAQ / Benefits */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-slate-200 mb-6 text-center">
                        Why Upgrade to Pro?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Leaf className="w-6 h-6 text-teal-400" />
                            </div>
                            <h3 className="font-bold text-slate-200 mb-2">Sustainability Insights</h3>
                            <p className="text-slate-400 text-sm">
                                Access full LCA scoring, eco-labels, and carbon footprint analysis for every material.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Database className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="font-bold text-slate-200 mb-2">Complete Data Access</h3>
                            <p className="text-slate-400 text-sm">
                                No more blurred values. Get exact capacity, voltage, and cycle life data for research.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-6 h-6 text-cyan-400" />
                            </div>
                            <h3 className="font-bold text-slate-200 mb-2">Citation & Export</h3>
                            <p className="text-slate-400 text-sm">
                                Export BibTeX citations, view DOI links, and access full publication metadata.
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <p className="text-slate-400 mb-4">
                        Join 5,000+ battery engineers and researchers
                    </p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 underline decoration-dotted underline-offset-4"
                    >
                        Create free account →
                    </Link>
                </div>
            </div>
        </div>
    );
}
