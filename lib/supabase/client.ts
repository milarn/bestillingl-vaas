import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Temporarily hardcoded for testing - REMOVE AFTER TESTING
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://keffgdttwiospmhcejej.supabase.co'
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZmZnZHR0d2lvc3BtaGNlamVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MDE4ODcsImV4cCI6MjA3NTQ3Nzg4N30.fryaoZr0r0Nnv1oTNo4WmQY2XO3eo_OzzGZ2qAEKjdQ'

  return createBrowserClient(supabaseUrl, supabaseKey)
}
