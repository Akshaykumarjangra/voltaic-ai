import { SkeletonMaterialCard } from '@/components/ui/skeleton'

export default function DatabaseLoading() {
    return (
        <div className="min-h-screen bg-slate-950">
            {/* Header Skeleton */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="mb-12">
                    <div className="h-12 w-3/4 bg-slate-800/50 rounded-lg animate-pulse mb-4" />
                    <div className="h-6 w-1/2 bg-slate-800/50 rounded animate-pulse" />
                </div>

                {/* Search Bar Skeleton */}
                <div className="mb-8">
                    <div className="h-14 w-full bg-slate-800/50 rounded-lg animate-pulse" />
                </div>

                {/* Filters Skeleton */}
                <div className="flex gap-4 mb-8">
                    <div className="h-10 w-32 bg-slate-800/50 rounded-lg animate-pulse" />
                    <div className="h-10 w-32 bg-slate-800/50 rounded-lg animate-pulse" />
                    <div className="h-10 w-32 bg-slate-800/50 rounded-lg animate-pulse" />
                </div>

                {/* Material Cards Grid Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(9)].map((_, i) => (
                        <SkeletonMaterialCard key={i} />
                    ))}
                </div>

                {/* Pagination Skeleton */}
                <div className="flex justify-center gap-2 mt-8">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-10 w-10 bg-slate-800/50 rounded-lg animate-pulse" />
                    ))}
                </div>
            </div>
        </div>
    )
}
