import Sidebar from '@/components/admin/Sidebar'

export const metadata = {
  title: { template: '%s · QRBite Admin', default: 'QRBite Admin' },
  description: 'QRBite restaurant management dashboard',
}

export default function AdminLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
