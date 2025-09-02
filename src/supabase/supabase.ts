import { createClient } from '@supabase/supabase-js'

// Yeh dono values tumhe Supabase Dashboard se milengi (Settings → API)
const supabaseUrl = "https://rwlualvopwxkqyiuigyj.supabase.co"   // <- apna Project URL yahan dalna
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3bHVhbHZvcHd4a3F5aXVpZ3lqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3NzA2OTgsImV4cCI6MjA3MjM0NjY5OH0.94vq5RHJEy8VhJ3XG07rZcvNI2dWdQr6rvBbdZf89D0"  // <- apna anon public API key yahan dalna

// Client create karna
export const supabase = createClient(supabaseUrl, supabaseKey)
