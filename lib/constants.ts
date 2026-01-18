// ==================== APPLICATION CONSTANTS ====================

export const APP_NAME = 'VoltaicAI'
export const APP_DESCRIPTION = "The World's Largest Battery Database"
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://voltaic-ai.com'

// ==================== PRICING ====================

export const PRICING = {
    PRO: {
        AMOUNT_INR: 999,
        AMOUNT_PAISE: 99900, // For Razorpay
        CURRENCY: 'INR',
    },
} as const

// ==================== SUBSCRIPTION TIERS ====================

export const SUBSCRIPTION_TIERS = {
    FREE: 'free',
    PENDING: 'pending_verification',
    PRO: 'pro',
} as const

export type SubscriptionTier = typeof SUBSCRIPTION_TIERS[keyof typeof SUBSCRIPTION_TIERS]

// ==================== ECO LABELS ====================

export const ECO_LABELS = {
    ECO_FRIENDLY: 'Eco-Friendly',
    NEUTRAL: 'Neutral',
    HAZARD: 'Hazard Risk',
} as const

export type EcoLabel = typeof ECO_LABELS[keyof typeof ECO_LABELS]

// ==================== GREEN SCORE THRESHOLDS ====================

export const GREEN_SCORE_THRESHOLDS = {
    ECO_FRIENDLY: 75,
    NEUTRAL: 40,
} as const

// ==================== PAGINATION ====================

export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
} as const

// ==================== ADMIN ====================

export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'akg4272@gmail.com'

// ==================== ROUTES ====================

export const ROUTES = {
    HOME: '/',
    DATABASE: '/database',
    MATERIAL: '/material',
    BLOG: '/blog',
    PRICING: '/pricing',
    SIGNUP: '/signup',
    LOGIN: '/login',
    ADMIN: '/admin',
    PROFILE: '/profile',
    UPGRADE: '/upgrade',
} as const

// ==================== DATA QUALITY ====================

export const DATA_QUALITY_THRESHOLDS = {
    HIGH: 80,
    MEDIUM: 50,
    LOW: 0,
} as const

// ==================== CONTACT ====================

export const CONTACT = {
    EMAIL: 'contact@voltaic-ai.com',
    SUPPORT: 'support@voltaic-ai.com',
    ADMIN: 'admin@voltaic-ai.com',
} as const

// ==================== SOCIAL LINKS ====================

export const SOCIAL_LINKS = {
    TWITTER: 'https://twitter.com/voltaicai',
    LINKEDIN: 'https://linkedin.com/company/voltaicai',
    GITHUB: 'https://github.com/voltaicai',
} as const
