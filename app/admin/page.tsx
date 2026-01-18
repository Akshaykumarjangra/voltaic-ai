import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PublicNavbar } from '@/components/navbar'
import { Users, DollarSign, TrendingUp, Award, Mail, Calendar, Shield, Lock } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
    const supabase = createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Redirect if not logged in
    if (!user) {
        redirect('/login')
    }

    // Fetch all users from profiles table
    const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

    const allProfiles = profiles || []

    // Calculate stats
    const totalUsers = allProfiles.length
    const proUsers = allProfiles.filter(p => p.subscription_tier === 'pro').length
    const freeUsers = totalUsers - proUsers

    // Mock revenue (in production, fetch from Razorpay)
    const totalRevenue = proUsers * 999 // ₹999 per pro user
    const monthlyRecurring = proUsers * 999

    // Recent signups (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const recentSignups = allProfiles.filter(p =>
        new Date(p.created_at) > sevenDaysAgo
    ).length

    return (
        <div className="min-h-screen bg-slate-950">
            <PublicNavbar />

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">
                            Admin Command Center
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg">
                        Manage users, track revenue, and grow your empire
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {/* Total Users */}
                    <div className="backdrop-blur-xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-2xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-mono mb-1">TOTAL USERS</p>
                                <h3 className="text-4xl font-bold text-teal-300">{totalUsers}</h3>
                            </div>
                            <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                                <Users className="w-6 h-6 text-teal-400" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            +{recentSignups} this week
                        </p>
                    </div>

                    {/* Pro Users */}
                    <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-mono mb-1">PRO USERS</p>
                                <h3 className="text-4xl font-bold text-purple-300">{proUsers}</h3>
                            </div>
                            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                                <Award className="w-6 h-6 text-purple-400" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            {freeUsers} free users
                        </p>
                    </div>

                    {/* Total Revenue */}
                    <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-mono mb-1">TOTAL REVENUE</p>
                                <h3 className="text-4xl font-bold text-green-300">₹{totalRevenue.toLocaleString()}</h3>
                            </div>
                            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-green-400" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            All-time earnings
                        </p>
                    </div>

                    {/* MRR */}
                    <div className="backdrop-blur-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-mono mb-1">MRR</p>
                                <h3 className="text-4xl font-bold text-cyan-300">₹{monthlyRecurring.toLocaleString()}</h3>
                            </div>
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-cyan-400" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            Monthly recurring
                        </p>
                    </div>
                </div>

                {/* Leads Table */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                    <div className="p-6 border-b border-slate-800">
                        <h2 className="text-2xl font-bold text-slate-200 flex items-center gap-2">
                            <Shield className="w-6 h-6 text-teal-400" />
                            User Management
                        </h2>
                        <p className="text-slate-400 mt-1">Manage user access and permissions</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-800 bg-slate-900/50">
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Email</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Status</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Created</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Last Login</th>
                                    <th className="text-left p-4 text-slate-400 font-mono text-sm">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allProfiles.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-slate-500">
                                            No users yet. Start by creating your first account!
                                        </td>
                                    </tr>
                                ) : (
                                    allProfiles.map((profile) => (
                                        <tr
                                            key={profile.id}
                                            className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors"
                                        >
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <Mail className="w-4 h-4 text-slate-500" />
                                                    <span className="text-slate-300 font-mono text-sm">
                                                        {profile.email || 'No email'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                {profile.subscription_tier === 'pro' ? (
                                                    <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 text-purple-300 rounded-full text-xs font-bold">
                                                        PRO
                                                    </span>
                                                ) : (
                                                    <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded-full text-xs font-bold">
                                                        FREE
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2 text-slate-500 text-sm">
                                                    <Calendar className="w-4 h-4" />
                                                    {new Date(profile.created_at).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="text-slate-500 text-sm">
                                                    {profile.last_sign_in_at
                                                        ? new Date(profile.last_sign_in_at).toLocaleDateString()
                                                        : 'Never'}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <form action="/api/admin/grant-pro" method="POST" className="inline">
                                                    <input type="hidden" name="user_id" value={profile.id} />
                                                    <button
                                                        type="submit"
                                                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${profile.subscription_tier === 'pro'
                                                                ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                                                                : 'bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/50'
                                                            }`}
                                                        disabled={profile.subscription_tier === 'pro'}
                                                    >
                                                        {profile.subscription_tier === 'pro' ? 'Pro Active' : 'Grant Pro'}
                                                    </button>
                                                </form>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Revenue Breakdown */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Revenue Widget */}
                    <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-green-400" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-200">Revenue Analytics</h3>
                                <p className="text-slate-500 text-sm">Razorpay Integration</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Total Sales</span>
                                <span className="text-2xl font-bold text-green-300">₹{totalRevenue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Pro Subscriptions</span>
                                <span className="text-xl font-bold text-slate-300">{proUsers}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Avg. Revenue per User</span>
                                <span className="text-lg font-bold text-slate-300">
                                    ₹{proUsers > 0 ? (totalRevenue / proUsers).toFixed(0) : '0'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
                            <Lock className="w-6 h-6 text-teal-400" />
                            Quick Actions
                        </h3>
                        <div className="space-y-3">
                            <button className="w-full px-4 py-3 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/50 rounded-lg transition-all text-left font-semibold">
                                Export User Data (CSV)
                            </button>
                            <button className="w-full px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/50 rounded-lg transition-all text-left font-semibold">
                                Send Broadcast Email
                            </button>
                            <button className="w-full px-4 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg transition-all text-left font-semibold">
                                View Revenue Reports
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
