#!/bin/bash

# Deployment Verification Script
# Run this script to verify your project is ready for deployment

echo "🚀 Guransh Website - Deployment Verification"
echo "============================================="

# Check if required files exist
echo -n "📁 Checking project structure... "
if [ -f "package.json" ] && [ -f "vite.config.ts" ] && [ -d "src" ] && [ -d "supabase/migrations" ]; then
    echo "✅ OK"
else
    echo "❌ Missing required files"
    exit 1
fi

# Check environment file
echo -n "🔧 Checking environment setup... "
if [ -f ".env.example" ] && [ -f ".env.local" ]; then
    echo "✅ OK"
else
    echo "❌ Environment files missing"
    exit 1
fi

# Check dependencies
echo -n "📦 Installing dependencies... "
if pnpm install > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# TypeScript check
echo -n "🔍 TypeScript check... "
if pnpm typecheck > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ TypeScript errors found"
    exit 1
fi

# Lint check
echo -n "🧹 Linting code... "
if pnpm lint > /dev/null 2>&1; then
    echo "✅ OK (warnings are acceptable)"
else
    echo "❌ Linting errors found"
    exit 1
fi

# Build test
echo -n "🔨 Testing production build... "
if pnpm build > /dev/null 2>&1; then
    echo "✅ OK"
else
    echo "❌ Build failed"
    exit 1
fi

echo ""
echo "🎉 All checks passed! Your project is ready for deployment."
echo ""
echo "Next steps:"
echo "1. Update .env with your actual Supabase credentials"
echo "2. Deploy to your preferred platform (Vercel/Netlify)"
echo "3. Run database migrations in Supabase"
echo "4. Create your first admin account"
echo ""
echo "📚 See DEPLOYMENT.md for detailed instructions"