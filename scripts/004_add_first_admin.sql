-- Add your first admin user
-- Replace 'your-email@example.com' with the email of the user you want to make admin
-- This user must already be registered in the system

-- First, find the user ID (uncomment and run this to find your user ID):
-- SELECT id, email FROM auth.users WHERE email = 'your-email@example.com';

-- Then insert into admin_users table (replace the UUID with your actual user ID):
-- INSERT INTO public.admin_users (user_id) 
-- VALUES ('00000000-0000-0000-0000-000000000000')
-- ON CONFLICT (user_id) DO NOTHING;

-- Example: If your email is admin@example.com and user ID is abc123...
-- INSERT INTO public.admin_users (user_id) 
-- SELECT id FROM auth.users WHERE email = 'admin@example.com'
-- ON CONFLICT (user_id) DO NOTHING;
