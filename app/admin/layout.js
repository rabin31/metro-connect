import AdminSidebar from '@/components/admin/admin-sidebar';
import AdminHeader from '@/components/admin/admin-header';

export default function AdminLayout({ children }) {
  return (
    <div className="bg-gray-50 min-h-screen flex">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <AdminHeader />
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
