'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-8 bg-slate-950 text-center px-4">

            {/* WARNING ICON */}
            <div className="w-24 h-24 bg-red-900/20 rounded-full flex items-center justify-center border border-red-900/50 animate-pulse">
                <AlertTriangle className="w-12 h-12 text-red-500" />
            </div>

            <div className="space-y-4 max-w-lg">
                <h2 className="text-4xl font-bold text-white tracking-tight">System Overload</h2>
                <p className="text-slate-400">
                    The singularity node encountered a critical fracture. The immune system has contained the anomaly.
                </p>
                <div className="text-xs font-mono text-red-400 bg-red-950/30 p-4 rounded-lg border border-red-900/50 overflow-x-auto">
                    {error.message || "Unknown Exception"}
                </div>
            </div>

            <button
                onClick={() => reset()}
                className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-200 bg-teal-600 font-mono rounded-full hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/25 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
                <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition duration-500" />
                REBOOT SYSTEM
            </button>
        </div>
    );
}
