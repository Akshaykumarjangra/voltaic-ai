# Changelog

All notable changes to Voltaic-AI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-19

### 🎉 Initial Release

The first production-ready release of Voltaic-AI - The World's Largest Battery Database.

### ✨ Added

#### Core Features
- **Battery Database**: 10,000+ validated electrochemical data points
- **Advanced Search**: AI-powered fuzzy search with Fuse.js
- **Material Detail Pages**: Comprehensive academic metadata for every material
- **Life Cycle Assessment (LCA)**: Sustainability scoring system with green scores and eco-labels
- **Subscription System**: Free and Pro tiers with Razorpay payment integration

#### Authentication & User Management
- Email/password authentication via Supabase Auth
- User profile management (view/edit name, phone, subscription status)
- Password reset flow (forgot password + reset pages)
- Secure row-level security (RLS) policies
- Admin dashboard for user management

#### UI/UX Components
- Complete UI component library:
  - Button (5 variants, 3 sizes, loading states)
  - Input (with labels, icons, error states)
  - Card (6 subcomponents)
  - Badge (5 variants)
  - Skeleton loaders (3 presets)
- Glassmorphism dark theme design
- Professional loading states
- Beautiful error pages (404, global error)
- Responsive navigation with profile access

#### Data Features
- BibTeX citation export
- Eco-filtering by green score and eco-label
- Data quality indicators
- Peer review badges
- Publication metadata display

#### Developer Experience
- Comprehensive README documentation
- Contributing guidelines
- Environment configuration examples
- Organized code structure
- TypeScript throughout
- Utility functions and constants library

#### SEO & Performance
- Dynamic sitemap generation
- robots.txt configuration
- PWA manifest for progressive web app support
- Server-side rendering
- Database indexes for performance
- Optimized queries

### 🔒 Security
- Row-level security policies in Supabase
- Admin-only access controls
- Payment data protected from public queries
- Secure password reset flow
- Environment variable validation
- No hardcoded credentials

### 📝 Documentation
- Comprehensive README with quick start
- SUPABASE_SETUP.md for database configuration
- ADMIN_SETUP.md for admin account creation
- CONTRIBUTING.md with development guidelines
- Code comments and TypeScript types
- API route documentation

### 🎨 Design System
- Color palette: Teal primary, Slate background
- Typography: Inter (sans), JetBrains Mono (code)
- Consistent glassmorphism effects
- Animated backgrounds and transitions
- Accessible contrast ratios

### 🛠️ Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Payments**: Razorpay
- **Validation**: Zod
- **Search**: Fuse.js
- **Charts**: Recharts (for LCA visualization)
- **Icons**: Lucide React

### 📊 Statistics
- 30+ files created
- ~4,000+ lines of code
- 50+ features implemented
- 5 reusable UI components
- 100% TypeScript coverage

### 🐛 Bug Fixes
- Fixed hardcoded Supabase URLs
- Fixed browser client environment variables
- Fixed RLS policies for privacy
- Fixed database schema trigger conflicts
- Fixed sitemap domain configuration
- Fixed missing imports in login page
- Fixed typo in skeleton component

### ⚡ Performance Improvements
- Added database indexes (email, subscription_tier, payment_id)
- Implemented server-side rendering
- Optimized image loading paths
- Reduced bundle size with proper imports

### 🔄 Changed
- Moved utility functions to centralized lib/utils.ts
- Reorganized constants to lib/constants.ts
- Updated navbar to link to profile instead of admin
- Improved profile table schema with complete fields

### 🗑️ Deprecated
- None (initial release)

### 🔧 Fixed
- Password reset email sending
- Profile update server actions
- Loading state animations
- Error boundary HTML structure

---

## [Unreleased]

### Planned Features
- [ ] Material comparison tool
- [ ] Favorites/bookmarks system
- [ ] Advanced search filters (capacity range, voltage range)
- [ ] CSV/bulk BibTeX export
- [ ] Email notifications (welcome, upgrade confirmation)
- [ ] Admin user search and filtering
- [ ] Dark/light mode toggle
- [ ] Mobile navigation menu
- [ ] Keyboard shortcuts
- [ ] Activity logging
- [ ] Analytics integration
- [ ] Unit and E2E tests
- [ ] Internationalization (i18n)

---

## Version History

- **1.0.0** (2026-01-19) - Initial production release
- **0.9.0** (2026-01-18) - Beta release with LCA integration
- **0.5.0** (2026-01-18) - Alpha release with basic features

---

**Note**: This changelog follows [Keep a Changelog](https://keepachangelog.com/) format and uses [Semantic Versioning](https://semver.org/).

For detailed commit history, see [GitHub commits](https://github.com/your-org/voltaic-ai/commits/main).
