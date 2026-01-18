import { Skeleton } from '@/components/ui/skeleton'

export default function MaterialLoading() {
    return (
        <div className="min-h-screen bg-slate-950">
            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Back Button Skeleton */}
                <Skeleton className="h-6 w-40 mb-8" />

                {/* Material Header */}
                <div className="mb-8">
                    <Skeleton className="h-12 w-3/4 mb-4" />
                    <div className="flex gap-2">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-28" />
                    </div>
                </div>

                {/* Publication Info Card */}
                <Skeleton className="h-64 w-full mb-6" />

                {/* Performance Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                </div>

                {/* LCA Dashboard */}
                <Skeleton className="h-80 w-full mb-6" />

                {/* Additional Details */}
                <Skeleton className="h-48 w-full" />
            </div>
        </div>
    )
}
