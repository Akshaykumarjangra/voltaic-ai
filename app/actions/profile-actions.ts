'use server'

import { createServerSupabaseClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

/**
 * Update user profile information
 */
export async function updateProfile(formData: FormData) {
    const supabase = createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: "Unauthorized" }
    }

    const full_name = formData.get('full_name') as string
    const phone = formData.get('phone') as string

    const { error } = await supabase
        .from('profiles')
        .update({
            full_name,
            phone,
            updated_at: new Date().toISOString()
        })
        .eq('id', user.id)

    if (error) {
        console.error('Profile update error:', error)
        return { error: error.message }
    }

    revalidatePath('/profile')
    return { success: true }
}

/**
 * Update user email
 */
export async function updateEmail(newEmail: string) {
    const supabase = createServerSupabaseClient()

    const { error } = await supabase.auth.updateUser({
        email: newEmail
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/profile')
    return { success: true, message: "Confirmation email sent to new address" }
}

/**
 * Update user password
 */
export async function updatePassword(newPassword: string) {
    const supabase = createServerSupabaseClient()

    const { error } = await supabase.auth.updateUser({
        password: newPassword
    })

    if (error) {
        return { error: error.message }
    }

    return { success: true, message: "Password updated successfully" }
}
