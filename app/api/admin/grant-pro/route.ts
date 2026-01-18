import { createServerSupabaseClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const supabase = createServerSupabaseClient()

    // Check if user is authenticated
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user_id from form data
    const formData = await request.formData()
    const userId = formData.get('user_id') as string

    if (!userId) {
        return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    // Update subscription tier to Pro
    const { error } = await supabase
        .from('profiles')
        .update({ subscription_tier: 'pro' })
        .eq('id', userId)

    if (error) {
        console.error('Error granting Pro access:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Redirect back to admin dashboard
    return NextResponse.redirect(new URL('/admin', request.url))
}
