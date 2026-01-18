import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant = 'default', children, ...props }, ref) => {
        const variants = {
            default: 'bg-slate-800 text-slate-300 border-slate-700',
            success: 'bg-green-500/10 text-green-400 border-green-500/30',
            warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
            danger: 'bg-red-500/10 text-red-400 border-red-500/30',
            info: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
        }

        return (
            <div
                ref={ref}
                className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border',
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </div>
        )
    }
)

Badge.displayName = 'Badge'

export { Badge }
