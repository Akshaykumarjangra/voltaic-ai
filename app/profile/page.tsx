import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PublicNavbar } from '@/components/navbar'
import { User, Mail, Phone, Shield, Calendar, CreditCard, Edit } from 'lucide-react'
import { updateProfile } from '@/app/actions/profile-actions'
import { SUBSCRIPTION_TIERS } from '@/lib/constants'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function ProfilePage() {
    const supabase = createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    const isPro = profile?.subscription_tier === SUBSCRIPTION_TIERS.PRO
    const isPending = profile?.subscription_tier === SUBSCRIPTION_TIERS.PENDING

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-4xl mx-auto px-4 py-16">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-200 mb-2">My Profile</h1>
                    <p className="text-slate-400">Manage your account settings and preferences</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Profile Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Personal Information */}
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-slate-200 flex items-center gap-2">
                                    <User className="w-6 h-6 text-teal-400" />
                                    Personal Information
                                </h2>
                            </div>

                            <form action={updateProfile} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        defaultValue={profile?.full_name || ''}
                                        placeholder="Enter your full name"
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-3 px-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                        <input
                                            type="email"
                                            value={user.email || ''}
                                            disabled
                                            className="w-full bg-slate-900/30 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-slate-500 cursor-not-allowed"
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-slate-600">
                                        Email cannot be changed directly. Contact support if needed.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            defaultValue={profile?.phone || ''}
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                                >
                                    <Edit className="w-4 h-4" />
                                    Save Changes
                                </button>
                            </form>
                        </div>

                        {/* Password Change */}
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-slate-200 mb-6 flex items-center gap-2">
                                <Shield className="w-6 h-6 text-purple-400" />
                                Security
                            </h2>

                            <Link
                                href="/reset-password"
                                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-purple-200 font-bold rounded-lg transition-all hover:bg-purple-500/10"
                            >
                                Change Password
                            </Link>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Subscription Status */}
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-teal-400" />
                                Subscription
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-slate-400 mb-1">Current Plan</div>
                                    <div className={`text-xl font-bold ${isPro ? 'text-green-400' :
                                            isPending ? 'text-yellow-400' :
                                                'text-slate-400'
                                        }`}>
                                        {profile?.subscription_tier?.toUpperCase()}
                                    </div>
                                </div>

                                {profile?.razorpay_payment_id && (
                                    <div>
                                        <div className="text-sm text-slate-400 mb-1">Payment ID</div>
                                        <div className="text-xs font-mono text-slate-500 break-all">
                                            {profile.razorpay_payment_id}
                                        </div>
                                    </div>
                                )}

                                {!isPro && (
                                    <Link
                                        href="/upgrade"
                                        className="block w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-bold py-3 rounded-lg transition-all text-center"
                                    >
                                        {isPending ? 'Pending Verification' : 'Upgrade to Pro'}
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Account Info */}
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-cyan-400" />
                                Account Info
                            </h3>

                            <div className="space-y-3 text-sm">
                                <div>
                                    <div className="text-slate-400">Member Since</div>
                                    <div className="text-slate-200 font-medium">
                                        {new Date(profile?.created_at || '').toLocaleDateString('en-US', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                </div>

                                <div>
                                    <div className="text-slate-400">Last Updated</div>
                                    <div className="text-slate-200 font-medium">
                                        {new Date(profile?.updated_at || profile?.created_at || '').toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
