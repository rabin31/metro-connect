// ============================================
// FILE: app/admin/community/page.js
// ============================================

'use client';

import React, { useState } from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { 
  Search, 
  Filter, 
  MapPin, 
  User, 
  Phone,
  Mail,
  Home,
  Calendar,
  AlertTriangle,
  FileText
} from 'lucide-react';

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterArea, setFilterArea] = useState('all');

  // Community people data with counts
  const communityPeople = [
    {
      id: 1,
      name: 'Rajesh Sharma',
      age: 42,
      phone: '+91 9876543210',
      email: 'rajesh@example.com',
      address: '123 Main Road, Kathmandu',
      area: 'Central District',
      problemsCount: 3,
      servicesCount: 2,
      lastActive: '2025-11-20'
    },
    {
      id: 2,
      name: 'Priya Shrestha',
      age: 28,
      phone: '+91 9876543211',
      email: 'priya@example.com',
      address: '456 Baneshwor, Kathmandu',
      area: 'Eastern Suburbs',
      problemsCount: 1,
      servicesCount: 1,
      lastActive: '2025-11-19'
    },
    {
      id: 3,
      name: 'Mohan Thapa',
      age: 35,
      phone: '+91 9876543212',
      email: 'mohan@example.com',
      address: '789 Patan, Lalitpur',
      area: 'Southern Zone',
      problemsCount: 2,
      servicesCount: 3,
      lastActive: '2025-11-20'
    },
    {
      id: 4,
      name: 'Sita Gurung',
      age: 45,
      phone: '+91 9876543213',
      email: 'sita@example.com',
      address: '321 Bhaktapur',
      area: 'Eastern Suburbs',
      problemsCount: 1,
      servicesCount: 2,
      lastActive: '2025-11-18'
    },
    {
      id: 5,
      name: 'Hari Prasad',
      age: 52,
      phone: '+91 9876543214',
      email: 'hari@example.com',
      address: '654 Koteshwor, Kathmandu',
      area: 'Central District',
      problemsCount: 0,
      servicesCount: 4,
      lastActive: '2025-11-17'
    },
    {
      id: 6,
      name: 'Anita Karki',
      age: 31,
      phone: '+91 9876543215',
      email: 'anita@example.com',
      address: '987 Jawalakhel, Lalitpur',
      area: 'Southern Zone',
      problemsCount: 2,
      servicesCount: 1,
      lastActive: '2025-11-20'
    },
    {
      id: 7,
      name: 'Bikram Shrestha',
      age: 38,
      phone: '+91 9876543216',
      email: 'bikram@example.com',
      address: '147 Gongabu, Kathmandu',
      area: 'Western Sector',
      problemsCount: 1,
      servicesCount: 2,
      lastActive: '2025-11-19'
    },
    {
      id: 8,
      name: 'Sunita Maharjan',
      age: 29,
      phone: '+91 9876543217',
      email: 'sunita@example.com',
      address: '258 Tokha, Kathmandu',
      area: 'Northern Region',
      problemsCount: 3,
      servicesCount: 1,
      lastActive: '2025-11-20'
    }
  ];

  // Filter people
  const filteredPeople = communityPeople.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesArea = filterArea === 'all' || person.area === filterArea;
    
    return matchesSearch && matchesArea;
  });

  // Calculate totals
  const totalPeople = communityPeople.length;
  const totalProblems = communityPeople.reduce((sum, person) => sum + person.problemsCount, 0);
  const totalServices = communityPeople.reduce((sum, person) => sum + person.servicesCount, 0);

  // Get unique areas for filter
  const areas = ['all', ...new Set(communityPeople.map(person => person.area))];

  return (
    <>
      <AdminHeader title="Community Members" />
      <div className="pt-16">
        <div className="w-full p-8">
          
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{totalPeople}</p>
                  <p className="text-sm text-gray-600">Total People</p>
                </div>
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{totalProblems}</p>
                  <p className="text-sm text-gray-600">Total Problems</p>
                </div>
                <div className="bg-red-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{totalServices}</p>
                  <p className="text-sm text-gray-600">Services Requested</p>
                </div>
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">
                    {areas.length - 1}
                  </p>
                  <p className="text-sm text-gray-600">Areas Covered</p>
                </div>
                <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex flex-wrap items-center gap-4">
              {/* Search */}
              <div className="flex-1 min-w-[300px]">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by name, area, or address..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Area Filter */}
              <div className="relative">
                <select
                  value={filterArea}
                  onChange={(e) => setFilterArea(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer"
                >
                  <option value="all">All Areas</option>
                  {areas.filter(area => area !== 'all').map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
                <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* People Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Person Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Age</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Problems</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Services</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPeople.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                        <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No people found</h3>
                        <p className="text-gray-600">Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  ) : (
                    filteredPeople.map(person => (
                      <tr key={person.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{person.name}</div>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Phone className="w-3 h-3" />
                                {person.phone}
                              </div>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Mail className="w-3 h-3" />
                                {person.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="text-sm text-gray-900">{person.area}</div>
                              <div className="text-xs text-gray-500">{person.address}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{person.age} years</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                            person.problemsCount > 0 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            <AlertTriangle className="w-3 h-3" />
                            {person.problemsCount}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                            person.servicesCount > 0 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            <FileText className="w-3 h-3" />
                            {person.servicesCount}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            {person.lastActive}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Area-wise Summary */}
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Area-wise Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areas.filter(area => area !== 'all').map(area => {
                const areaPeople = communityPeople.filter(person => person.area === area);
                const areaProblems = areaPeople.reduce((sum, person) => sum + person.problemsCount, 0);
                const areaServices = areaPeople.reduce((sum, person) => sum + person.servicesCount, 0);
                
                return (
                  <div key={area} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold text-gray-900">{area}</h3>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{areaPeople.length}</p>
                        <p className="text-xs text-gray-600">People</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-600">{areaProblems}</p>
                        <p className="text-xs text-gray-600">Problems</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-600">{areaServices}</p>
                        <p className="text-xs text-gray-600">Services</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}