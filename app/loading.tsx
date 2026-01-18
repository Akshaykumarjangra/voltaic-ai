import { Loader2 } from 'lucide-react'

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
            <div className="text-center space-y-6">
                {/* Animated Logo/Spinner */}
                <div className="relative inline-block">
                    {/* Outer Ring */}
                    <div className="w-24 h-24 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />

                    {/* Inner Glow */}
                    <div className="absolute inset-4 bg-teal-500/10 rounded-full animate-pulse" />

                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">V</span>
                        </div>
                    </div>
                </div>

                {/* Loading Text */}
                <div>
                    <h2 className="text-2xl font-bold text-teal-400 mb-2">Loading</h2>
                    <p className="text-slate-500 text-sm">Initializing quantum database...</p>
                </div>

                {/* Animated Dots */}
                <div className="flex justify-center gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
            </div>
        </div>
    )
}
