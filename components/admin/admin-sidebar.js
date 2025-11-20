'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Wrench, 
  Map, 
  AlertCircle, 
  Users, 
  Wallet, 
  UsersRound, 
  BrickWallShield,
  Bell,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Wrench, label: 'Service Requests', href: '/admin/service-requests' },
    { icon: Map, label: 'Metro Map', href: '/admin/metro-map' },
    { icon: Users, label: 'Community Problems', href: '/admin/community-problems' },
    { icon: BrickWallShield, label: 'Tenders', href: '/admin/tenders' },
    { icon: Wallet, label: 'Manage Budget', href: '/admin/budget' },
    { icon: Bell, label: 'Emergency Alert', href: '/admin/emergency' },
  ];

  return (
    <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-3">
          <img src='/images/blacklogo.png' alt='' className='h-8 object-cover' />
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Help Section */}
      <div className="p-4 border-t border-gray-200">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
          <HelpCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">Help and first steps</span>
        </button>
      </div>
    </div>
  );
}