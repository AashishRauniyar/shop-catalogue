# Guransh Website - Product Catalog

A modern React-based product catalog website with admin panel for managing products and categories.

## Features

- 🛍️ Product catalog with category filtering
- 👨‍💼 Admin panel for product management
- 🔐 Secure authentication (signup for first admin, then login only)
- 📱 Responsive design with Tailwind CSS
- ☁️ Supabase backend with real-time updates
- 🖼️ Image upload and management

## Quick Setup

### 1. Clone and Install Dependencies

```bash
cd project
pnpm install
```

### 2. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Update `.env.local` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Run Database Migrations

Apply the database schema to your Supabase project:

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link your project (use your project ref from Supabase dashboard)
supabase link --project-ref your-project-ref

# Apply migrations
supabase db push
```

### 4. Start Development Server

```bash
pnpm dev
```

## First Time Setup

1. **Initial Admin Account**: When you first visit the site, you'll see a signup form to create your admin account
2. **After Signup**: Once the admin account is created, the site automatically switches to login-only mode
3. **Security**: Only the admin can manage products and categories through the authenticated panel

## Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

### Option 2: Netlify

1. Build the project: `pnpm build`
2. Upload the `dist` folder to [Netlify](https://netlify.com)
3. Add environment variables in Netlify dashboard

### Option 3: Manual Deployment

```bash
# Build for production
pnpm build

# The dist/ folder contains all files needed for deployment
# Upload dist/ contents to your web server
```

## Environment Variables

Create a `.env` file with:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_APP_NAME=Guransh Website
VITE_APP_VERSION=1.0.0
```

## Database Schema

The application uses the following tables:

- **categories**: Product categories with id, name, created_at
- **products**: Products with id, name, description, price, image_url, category_id, timestamps

All tables have Row Level Security (RLS) enabled:
- Public read access for browsing products
- Authenticated access required for managing content

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Type checking

## Support

For issues or questions, please check the code comments or create an issue in the repository.