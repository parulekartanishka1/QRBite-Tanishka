import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

// Read env variables from .env.local
const envPath = './.env.local'
const envContent = fs.readFileSync(envPath, 'utf8')
const env = {}
envContent.split('\n').forEach(line => {
  const [key, ...valueParts] = line.split('=')
  if (key && valueParts.length) {
    env[key.trim()] = valueParts.join('=').trim()
  }
})

const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL']
const supabaseKey = env['NEXT_PUBLIC_SUPABASE_ANON_KEY']

const supabase = createClient(supabaseUrl, supabaseKey)

async function createAdmin() {
  const email = 'admin@qrbite.in'
  const password = 'AdminPassword123' // You can change this

  console.log(`Signing up user "${email}"...`)
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    console.error('❌ Error during signup:', error.message)
    process.exit(1)
  }

  const userId = data.user?.id
  if (!userId) {
    console.error('❌ Signup succeeded but no user ID was returned.')
    process.exit(1)
  }

  console.log('\n==================================================')
  console.log('🎉 SIGNUP SUCCESSFUL!')
  console.log('==================================================')
  console.log(`User ID (UUID): ${userId}`)
  console.log(`Email:          ${email}`)
  console.log('\nTo complete setup and assign the "admin" role, please run the following SQL command in your Supabase SQL Editor:')
  console.log(`\nINSERT INTO public.profiles (id, role, display_name, email)
VALUES ('${userId}', 'admin', 'Admin User', '${email}')
ON CONFLICT (id) DO UPDATE SET role = 'admin';`)
  console.log('==================================================\n')
  
  process.exit(0)
}

createAdmin()
