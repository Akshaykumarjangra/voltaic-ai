'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log error to monitoring service
        console.error('Global Error:', error)
    }, [error])

    return (
        <html lang="en" className="dark">
            <body className="min-h-screen bg-slate-950">
                <div className="min-h-screen flex flex-col items-center justify-center space-y-8 text-center px-4">
                    {/* Background Effects */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>

                    {/* Warning Icon */}
                    <div className="w-24 h-24 bg-red-900/20 rounded-full flex items-center justify-center border-2 border-red-900/50 animate-pulse">
                        <AlertTriangle className="w-12 h-12 text-red-500" />
                    </div>

                    {/* Main Content */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 max-w-2xl">
                        <h2 className="text-4xl font-bold text-white tracking-tight mb-4">
                            Critical System Error
                        </h2>

                        <p className="text-slate-400 mb-6">
                            The application encountered a fatal error and needs to restart.
                            Don't worry, your data is safe.
                        </p>

                        <div className="text-xs font-mono text-red-400 bg-red-950/30 p-4 rounded-lg border border-red-900/50 overflow-x-auto mb-8 text-left">
                            <div className="text-red-300 mb-2">Error Details:</div>
                            {error.message || "Unknown Exception"}
                            {error.digest && (
                                <div className="mt-2 text-slate-500">
                                    Digest: {error.digest}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => reset()}
                                className="group inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all bg-teal-600 rounded-full hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/25 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                            >
                                <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" />
                                Try Again
                            </button>

                            <Link
                                href="/"
                                className="inline-flex items-center justify-center px-8 py-3 font-semibold border-2 border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white rounded-full transition-all hover:bg-slate-800/50"
                            >
                                <Home className="w-4 h-4 mr-2" />
                                Go Home
                            </Link>
                        </div>
                    </div>

                    <p className="text-xs text-slate-600">
                        If this error persists, please contact support@voltaic-ai.com
                    </p>
                </div>
            </body>
        </html>
    )
}
