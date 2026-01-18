import { createServerSupabaseClient } from '@/lib/supabase/server'
import RazorpayButton from '@/components/razorpay-button'
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'

export default async function UpgradePage({ searchParams }: { searchParams: { success?: string } }) {
    const supabase = createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return (
            <div className="min-h-screen pt-24 text-center">
                <h1 className="text-2xl text-slate-300">Authentication Required</h1>
                <Link href="/login" className="text-teal-400 mt-4 block">Go to Login</Link>
            </div>
        )
    }

    // Fetch current status
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

    const isPending = profile?.subscription_tier === 'pending_verification'
    const isPro = profile?.subscription_tier === 'pro'
    const isSuccess = searchParams.success === 'true'

    return (
        <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-200 to-cyan-400 mb-6">
                    Upgrade to Voltaic Pro
                </h1>
                <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                    Unlock the full schematic of battery data. Get unblurred access to Voltage, Capacity, and Advanced Metrics.
                </p>

                {isSuccess || isPending ? (
                    <div className="bg-teal-500/10 border border-teal-500/20 p-8 rounded-2xl max-w-lg mx-auto">
                        <CheckCircle2 className="w-16 h-16 text-teal-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-2">Payment Received</h2>
                        <p className="text-teal-200">
                            Your access is being verified by the administrator. <br />
                            Status: <span className="font-mono bg-teal-900/50 px-2 py-1 rounded text-sm uppercase">{profile?.subscription_tier}</span>
                        </p>
                        <Link href="/" className="mt-6 inline-block text-sm text-slate-400 hover:text-white transition">
                            &larr; Return to Database
                        </Link>
                    </div>
                ) : isPro ? (
                    <div className="bg-green-500/10 border border-green-500/20 p-8 rounded-2xl max-w-lg mx-auto">
                        <ShieldCheck className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-2">Pro Access Active</h2>
                        <p className="text-green-200">
                            You have full access to the Voltaic-AI network.
                        </p>
                        <Link href="/" className="mt-6 inline-block bg-green-500 text-slate-950 px-6 py-2 rounded-full font-bold">
                            Go to Search
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8 items-center text-left max-w-3xl mx-auto">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-teal-500/20 p-2 rounded-lg">
                                    <Zap className="w-6 h-6 text-teal-400" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg">Unblurred Telemetry</h3>
                                    <p className="text-slate-400">See exact Voltage and Capacity values for all materials.</p>
                                </div>
                            </div>
                            {/* More features... */}
                        </div>

                        <div className="bg-slate-900/50 backdrop-blur border border-slate-800 p-8 rounded-2xl text-center">
                            <div className="text-5xl font-bold text-white mb-2">₹999</div>
                            <div className="text-slate-500 text-sm mb-8">One-time payment</div>

                            <RazorpayButton userId={user.id} email={user.email || ''} />

                            <p className="text-xs text-slate-600 mt-4">
                                Secure payment via Razorpay.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
