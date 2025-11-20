'use client';

import React from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { 
  FileText, 
  Bell, 
  AlertTriangle, 
  CheckCircle,
  MapPin,
  AlertCircle
} from 'lucide-react';

// Stats Cards Component
function StatsCards() {
  const stats = [
    { icon: FileText, label: 'Total Service Requests', value: '128', color: 'bg-blue-500' },
    { icon: Bell, label: 'Notifications', value: '12', color: 'bg-red-500' },
    { icon: AlertTriangle, label: 'Pending Problems', value: '96', color: 'bg-green-500' },
    { icon: CheckCircle, label: 'Resolved', value: '13', color: 'bg-yellow-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Service Requests Table Component
function ServiceRequestsTable() {
  const requests = [
    { id: 1, name: 'Birth Certificate', type: 'Civil Document', status: 'Approved', date: '2025-11-10', province: 'Bagmati' },
    { id: 2, name: 'Citizenship', type: 'Civil Document', status: 'In Progress', date: '2025-11-10', province: 'Lumbini' },
    { id: 3, name: 'Road Repair Request', type: 'Infrastructure / Civic', status: 'Approved', date: '2024-05-10', province: 'Sudurpaschim' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 mb-8">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font- text-medium text-gray-900">Service Requests Monitor</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Service name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Service Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Province</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map((request) => (
              <tr key={request.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{request.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{request.type}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    request.status === 'Approved' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      request.status === 'Approved' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></span>
                    {request.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{request.date}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{request.province}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Bottom Section Component
function BottomSection() {
  const notifications = [
    { icon: CheckCircle, text: 'Our road repair request has been approved.', color: 'text-green-600' },
    { icon: AlertTriangle, text: 'Water supply will be disrupted today 3-5 PM.', color: 'text-orange-600' },
    { icon: AlertCircle, text: 'Heavy rainfall warning issued. Stay safe.', color: 'text-red-600' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Metro Map */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Metro Map</h3>
        <div className="bg-gray-50 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">Map visualization would appear here</p>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Notifications</h3>
        <div className="space-y-3">
          {notifications.map((notification, index) => {
            const Icon = notification.icon;
            return (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${notification.color}`} />
                <p className="text-sm text-gray-700">{notification.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Main Dashboard Page
export default function DashboardPage() {
  return (
    <>
      <AdminHeader title="Dashboard" />
      <div className="pt-16">
        <div className="p-8">
          <StatsCards />
          <ServiceRequestsTable />
          <BottomSection />
        </div>
      </div>
    </>
  );
}