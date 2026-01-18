'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'

// You might need to add this type definition to a global.d.ts file if TS complains
declare global {
    interface Window {
        Razorpay: any;
    }
}

interface RazorpayButtonProps {
    userId: string;
    email: string;
}

export default function RazorpayButton({ userId, email }: RazorpayButtonProps) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const loadScript = (src: string) => {
        return new Promise((resolve) => {
            const script = document.createElement('script')
            script.src = src
            script.onload = () => {
                resolve(true)
            }
            script.onerror = () => {
                resolve(false)
            }
            document.body.appendChild(script)
        })
    }

    const handlePayment = async () => {
        setLoading(true)
        const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js')

        if (!res) {
            alert('Razorpay SDK failed to load. Are you online?')
            setLoading(false)
            return
        }

        // CREATE ORDER on SERVER (omitted for MVP speed, using client-side options for testing flow, but normally you'd call an API)
        // For MVP Demo, we can simulate success or just trigger the open.
        // Ideally, we need an order_id from server. 
        // BUT since we are setting up the architecture, let's assume we use a "donation" mode or simple payment link logic,
        // OR we just assume this is a pure client trigger for now and we handle verification manually.

        // HOWEVER, the user asked for "Call a Server Action to update the user's status ... and save the razorpay_payment_id".
        // So we'll use the handler to call the server update.

        const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            currency: "INR",
            amount: "99900", // 999 INR
            name: "Voltaic-AI Pro",
            description: "Unlock the full battery database",
            image: "https://example.com/logo.png", // Replace with your logo
            handler: async function (response: any) {
                // Call Server Action
                try {
                    // We need to import this dynamically or call via API endpoint
                    // Since this is a client component, we pass the logic via props or simpler, just call an API route.
                    // Let's use fetch to a server action wrapper or api route.
                    // Actually, server actions can be imported.

                    // To keep it clean, let's assume we have a `verifyPayment` prop or we call the action directly.
                    // I'll implement `recordPayment` in the actions file and import it here.

                    const { recordPayment } = await import('@/app/actions/user-actions')
                    await recordPayment(response.razorpay_payment_id)

                    alert('Payment Successful! Admin verifying.')
                    router.push('/upgrade?success=true')
                    router.refresh()

                } catch (error) {
                    console.error(error)
                    alert('Payment recorded but verification failed. Contact support.')
                }
            },
            prefill: {
                email: email,
            },
            theme: {
                color: "#14b8a6", // Teal-500
            },
        }

        const paymentObject = new window.Razorpay(options)
        paymentObject.open()
        setLoading(false)
    }

    return (
        <button
            onClick={handlePayment}
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(20,184,166,0.5)] hover:shadow-[0_0_40px_rgba(20,184,166,0.7)] transition-all transform hover:scale-105 flex items-center gap-2"
        >
            {loading ? <Loader2 className="animate-spin" /> : 'Unlock Access (₹999)'}
        </button>
    )
}
