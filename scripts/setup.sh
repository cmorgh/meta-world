#!/bin/bash

# MetaWorld Ecosystem Setup Script
# Sets up the development environment for all packages

echo "🌌 Setting up MetaWorld Ecosystem..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install dependencies for all packages
echo "📦 Installing package dependencies..."
npm install --workspaces

# Generate Prisma client for meta-world-app
echo "🗄️  Generating Prisma client..."
cd packages/meta-world-app
npx prisma generate
cd ../..

# Build all packages in dependency order
echo "🔨 Building packages..."
npm run build --workspace=@sitemap/crawler
npm run build --workspace=@sitemap/viewer-3d

echo "✨ Setup complete! Ready to start building the MetaWorld."
echo ""
echo "🚀 Quick start:"
echo "  npm run dev                    # Start MetaWorld app"
echo "  npm run dev:demo              # Start demo app"
echo "  npm run typecheck             # Check all packages"
echo ""
echo "📚 Next steps:"
echo "  1. Set up your database (PostgreSQL)"
echo "  2. Configure environment variables"
echo "  3. Run database migrations"
echo "  4. Start implementing the Soul ID AI model"