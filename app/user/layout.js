import UserSidebar from '@/components/user/user-sidebar';
import UserHeader from '@/components/user/user-header';

export default function UserLayout({ children }) {
  return (
    <div className="bg-gray-50 min-h-screen flex">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <UserHeader />
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
