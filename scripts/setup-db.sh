#!/bin/bash

echo "🔧 Setting up Guransh Website Database"
echo "====================================="

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI not found. Installing..."
    npm install -g supabase
fi

# Check if project is linked
if [ ! -f ".supabase/config.toml" ]; then
    echo "🔗 Project not linked to Supabase yet."
    echo "Please run: supabase link --project-ref YOUR_PROJECT_REF"
    echo "You can find your project ref in your Supabase dashboard URL"
    exit 1
fi

echo "📊 Running database migrations..."
supabase db push

echo "🌱 Adding seed data..."
if [ -f "supabase/seed.sql" ]; then
    supabase db reset --linked
else
    echo "⚠️  No seed.sql found, skipping seed data"
fi

echo "✅ Database setup complete!"
echo "🚀 Your application should now show products"