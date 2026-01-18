import Link from 'next/link'
import { Home, AlertCircle } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            <div className="relative">
                {/* 404 Icon */}
                <div className="flex justify-center mb-8">
                    <div className="relative">
                        <div className="w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 animate-pulse">
                            <AlertCircle className="w-16 h-16 text-purple-400" />
                        </div>
                        {/* Orbit animation */}
                        <div className="absolute inset-0 border-2 border-purple-500/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                    </div>
                </div>

                {/* Main Content */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center max-w-2xl">
                    <h1 className="text-8xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
                            404
                        </span>
                    </h1>

                    <h2 className="text-3xl font-bold text-slate-200 mb-4">
                        Data Point Not Found
                    </h2>

                    <p className="text-slate-400 mb-8 text-lg">
                        The material you're searching for has escaped to higher dimensions.
                        Our quantum sensors couldn't locate it in this coordinate space.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50"
                        >
                            <Home className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Return Home
                        </Link>

                        <Link
                            href="/database"
                            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-purple-200 font-bold rounded-full transition-all hover:bg-purple-500/10"
                        >
                            Browse Database
                        </Link>
                    </div>

                    {/* Helper Text */}
                    <p className="mt-8 text-xs text-slate-600">
                        Error Code: 404 | Reality Discontinuity Detected
                    </p>
                </div>
            </div>
        </div>
    )
}
