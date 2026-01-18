'use client'

import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Mail, Loader2, ArrowRight, CheckCircle, Users } from 'lucide-react'
import { PublicNavbar } from '@/components/navbar'

export default function SignupPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<{ text: string, type: 'error' | 'success' } | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage(null)

        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
            })
            if (error) throw error
            setMessage({
                text: 'Account created! Check your email for confirmation link.',
                type: 'success'
            })
            setTimeout(() => {
                router.push('/login')
            }, 2000)
        } catch (error: any) {
            setMessage({ text: error.message, type: 'error' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 relative overflow-hidden">
                {/* Background Pulse Effects */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

                <div className="w-full max-w-md relative z-10">
                    {/* Social Proof Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                            <Users className="w-4 h-4 text-teal-400" />
                            <span className="text-teal-300 font-semibold text-sm">
                                Join 5,000+ Battery Engineers
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 mb-2">
                            Start Your Research Journey
                        </h1>
                        <p className="text-slate-400">
                            Get instant access to the world's largest battery database
                        </p>
                    </div>

                    {/* Signup Card */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                                    required
                                />
                            </div>

                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                <input
                                    type="password"
                                    placeholder="Password (min. 6 characters)"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                                    required
                                    minLength={6}
                                />
                            </div>

                            {message && (
                                <div className={`p-3 rounded-lg text-sm ${message.type === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                    {message.text}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
                            >
                                {loading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    <>
                                        Create Free Account
                                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Benefits List */}
                        <div className="mt-6 pt-6 border-t border-slate-800">
                            <p className="text-slate-500 text-sm mb-3">What you'll get:</p>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <CheckCircle className="w-4 h-4 text-teal-400" />
                                    Search 10,000+ battery materials
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <CheckCircle className="w-4 h-4 text-teal-400" />
                                    AI-powered research insights
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <CheckCircle className="w-4 h-4 text-teal-400" />
                                    Weekly newsletter updates
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <button
                                onClick={() => router.push('/login')}
                                className="text-slate-500 hover:text-teal-400 text-sm transition-colors"
                            >
                                Already have an account? <span className="underline">Sign In</span>
                            </button>
                        </div>
                    </div>

                    {/* Trust Signals */}
                    <div className="mt-6 text-center">
                        <p className="text-slate-600 text-xs">
                            Trusted by researchers at MIT, Stanford, IIT, and Oxford
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
