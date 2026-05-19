import { redirect } from 'next/navigation'

/** Root route — redirect everyone to the admin dashboard for now. */
export default function RootPage() {
  redirect('/admin/dashboard')
}