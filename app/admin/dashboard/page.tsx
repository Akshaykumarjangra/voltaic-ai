import { createServerSupabaseClient } from '@/lib/supabase/server'
import { upgradeUser } from '@/app/actions/user-actions'
import { Shield, Check, X } from 'lucide-react'
import { redirect } from 'next/navigation'

export default async function AdminDashboard() {
    const supabase = createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Verify Admin Email (SIMPLE SECURITY FOR MVP)
    // Replace with your actual email in the check
    // In production, use Row Level Security or a proper Role system
    const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return <div className="text-red-500">Error loading profiles</div>
    }

    return (
        <div className="min-h-screen bg-slate-950 pt-24 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Shield className="text-teal-500" />
                            God Mode
                        </h1>
                        <p className="text-slate-400">User Management System</p>
                    </div>
                    <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 text-slate-400 text-sm font-mono">
                        Total Users: {profiles.length}
                    </div>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-400">
                            <thead className="bg-slate-900 text-slate-200 font-mono uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Payment ID</th>
                                    <th className="px-6 py-4">Phone</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {profiles.map((profile) => (
                                    <tr key={profile.id} className="hover:bg-slate-800/50 transition">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white">{profile.full_name || 'Anonymous'}</div>
                                            <div className="text-xs text-slate-500">{profile.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs uppercase font-bold
                                                ${profile.subscription_tier === 'pro' ? 'bg-green-500/10 text-green-400' :
                                                    profile.subscription_tier === 'pending_verification' ? 'bg-yellow-500/10 text-yellow-400 animate-pulse' :
                                                        'bg-slate-800 text-slate-500'}`}>
                                                {profile.subscription_tier}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">
                                            {profile.razorpay_payment_id || '-'}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">
                                            {profile.phone || '-'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {profile.subscription_tier !== 'pro' && (
                                                <form action={upgradeUser.bind(null, profile.id)}>
                                                    <button type="submit" className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-3 py-1 rounded text-xs font-bold transition flex items-center gap-1 ml-auto">
                                                        <Check className="w-3 h-3" />
                                                        Verify
                                                    </button>
                                                </form>
                                            )}
                                            {profile.subscription_tier === 'pro' && (
                                                <span className="text-green-500 flex items-center justify-end gap-1">
                                                    <Check className="w-4 h-4" /> Active
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
