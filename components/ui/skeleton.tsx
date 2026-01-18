import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'circular' | 'rectangular'
}

export function Skeleton({ className, variant = 'rectangular', ...props }: SkeletonProps) {
    const variants = {
        text: 'h-4 rounded',
        circular: 'rounded-full',
        rectangular: 'rounded-lg',
    }

    return (
        <div
            className={cn(
                'animate-pulse bg-slate-800/50',
                variants[variant],
                className
            )}
            {...props}
        />
    )
}

// Preset skeleton patterns
export function SkeletonCard() {
    return (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex gap-4 mt-6">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
            </div>
        </div>
    )
}

export function SkeletonTable() {
    return (
        <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
            ))}
        </div>
    )
}

export function SkeletonMaterialCard() {
    return (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton variant="circular" className="w-8 h-8" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex gap-2 mt-4">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
            </div>
        </div>
    )
}
