# 🔋 Voltaic-AI - The World's Largest Battery Database

> Access 10,000+ validated electrochemical data points. Powered by AI-Enhanced Research.

[![Next.js](https://img.shields.io/badge/Next.js-14.1-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth-green?logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Features

- 🔍 **Advanced Search** - AI-powered fuzzy search with Fuse.js
- 🌱 **LCA Sustainability Metrics** - Eco-scoring for every material
- 🎯 **Pro/Free Tiers** - Monetization with Razorpay
- 🔐 **Secure Authentication** - Row-level security with Supabase
- 📊 **Beautiful Visualizations** - Recharts for data insights
- 📝 **Academic Citations** - BibTeX export support
- 🎨 **Glassmorphism UI** - Modern dark theme design
- ⚡ **Self-Healing Data** - Zod validation with automatic correction

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Razorpay account (for payments)
- Python 3.11+ (for data processing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/voltaic-ai.git
   cd voltaic-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
   ADMIN_EMAIL=your_admin_email
   ```

4. **Set up Supabase database**
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Copy and execute `supabase/schema.sql`

5. **Process battery data (optional)**
   ```bash
   # Set up Python environment
   pip install pandas google-generativeai tqdm

   # Set API key
   $env:GEMINI_API_KEY = "your_gemini_key"

   # Run data extraction
   python extract_physics.py
   ```

6. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
voltaic-ai/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   ├── admin/                # Admin dashboard
│   ├── database/             # Main database page
│   ├── material/[slug]/      # Material detail pages
│   ├── blog/                 # Blog/research articles
│   └── ...
├── components/               # Reusable components
│   ├── ui/                   # UI components
│   ├── navbar.tsx            # Navigation
│   ├── razorpay-button.tsx   # Payment integration
│   └── lca-dashboard.tsx     # LCA charts
├── lib/                      # Utilities and helpers
│   ├── supabase/             # Supabase clients
│   ├── validator.ts          # Zod schemas
│   ├── constants.ts          # App constants
│   └── utils.ts              # Helper functions
├── supabase/                 # Database schema
│   └── schema.sql
├── public/                   # Static assets
└── database.json             # Battery materials data
```

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Glassmorphism
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Payments**: Razorpay
- **Validation**: Zod
- **Search**: Fuse.js
- **Charts**: Recharts
- **Icons**: Lucide React

### Data Flow

```
User Request → Next.js → Supabase Auth → RLS Policies → Material Data → Response
```

### Subscription Tiers

| Tier | Access | Cost |
|------|--------|------|
| **Free** | Search, blurred data | ₹0 |
| **Pending** | Awaiting admin verification | - |
| **Pro** | Full unblurred access | ₹999 |

## 🔐 Security Features

- ✅ Row-level security (RLS) in Supabase
- ✅ Admin-only routes protected by middleware
- ✅ Payment data hidden from public queries
- ✅ Secure session management
- ✅ CSRF protection on API routes

## 🎨 Design System

### Colors
- **Primary**: Teal (#14b8a6)
- **Secondary**: Cyan (#06b6d4)
- **Background**: Slate-950 (#020617)
- **Accents**: Purple, Pink gradients

### Typography
- **Sans**: Inter
- **Mono**: JetBrains Mono

## 📊 Database Schema

### `profiles` Table
```sql
- id (uuid, PK)
- email (text, NOT NULL)
- full_name (text)
- phone (text)
- subscription_tier (enum: free, pending_verification, pro)
- razorpay_payment_id (text)
- created_at (timestamp)
```

See `supabase/schema.sql` for complete schema.

## 🧪 Testing

The application currently runs on `npm run dev`. For production:

```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `python extract_physics.py` - Process battery data

## 🛠️ Configuration

### Admin Setup

1. Create your account at `/signup`
2. Update admin email in `supabase/schema.sql`
3. Re-execute schema
4. Login and access `/admin`

See [ADMIN_SETUP.md](./ADMIN_SETUP.md) for details.

### Payment Integration

1. Get Razorpay API keys from dashboard
2. Add `NEXT_PUBLIC_RAZORPAY_KEY_ID` to `.env.local`
3. Configure webhook for payment verification

## 🌍 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_RAZORPAY_KEY_ID=
NEXT_PUBLIC_APP_URL=https://your-domain.com
ADMIN_EMAIL=
```

## 📖 Documentation

- [Supabase Setup](./SUPABASE_SETUP.md)
- [Admin Setup](./ADMIN_SETUP.md)
- [API Documentation](./docs/API.md) _(coming soon)_
- [Contributing Guidelines](./CONTRIBUTING.md) _(coming soon)_

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Battery data sourced from peer-reviewed publications
- UI inspiration from modern SaaS applications
- Built with ❤️ for researchers worldwide

## 📧 Contact

- **Email**: contact@voltaic-ai.com
- **Support**: support@voltaic-ai.com
- **Twitter**: [@voltaicai](https://twitter.com/voltaicai)

## 🔮 Roadmap

- [ ] Material comparison tool
- [ ] Favorites/bookmarks
- [ ] Advanced filters
- [ ] API for developers
- [ ] Mobile app
- [ ] Internationalization (i18n)
- [ ] Real-time collaboration

---

**Made with** ⚡ **by the Voltaic-AI Team**
