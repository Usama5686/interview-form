import { createClient } from "@supabase/supabase-js";

// Use Vite environment variables (secure and not committed to git)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate that credentials are available
if (!supabaseUrl || !supabaseKey) {
  console.error(
    "❌ Supabase credentials are missing!\n\n" +
      "Please ensure your .env.local file contains:\n" +
      "VITE_SUPABASE_URL=your_supabase_project_url\n" +
      "VITE_SUPABASE_ANON_KEY=your_supabase_anon_key\n\n" +
      "Get these from: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api",
  );
}

// Create and export Supabase client with proper configuration
export const supabase = createClient(supabaseUrl || "", supabaseKey || "", {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
