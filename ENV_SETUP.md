# Environment Setup Guide

## 🚀 Quick Start

1. **Copy the environment template:**

   ```bash
   cp .env.example .env.local
   ```

2. **Add your Supabase credentials to `.env.local`:**

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🔐 Security Notes

- ✅ `.env.local` is automatically ignored by git (safe to use)
- ✅ Never commit `.env.local` or any file with real credentials
- ✅ Use `.env.example` as a template for others
- ✅ The `VITE_` prefix is required for Vite to expose variables to the browser

## 📍 File Locations

- `.env.example` - Template (safe to commit)
- `.env.local` - Your local credentials (never commit)
- `.gitignore` - Prevents accidental credential commits

## 🔧 Troubleshooting

If you see "Missing Supabase credentials" error:

1. Check that `.env.local` exists in project root
2. Verify variable names match exactly (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
3. Restart the development server after adding credentials
4. Check browser console for detailed error messages
