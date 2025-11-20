'use client';

import React, { useState } from 'react';
import { 
  Filter, 
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  ChevronDown
} from 'lucide-react';

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@example.com',
      phone: '+977 9841234567',
      serviceType: 'Birth Certificate', 
      category: 'Civil Document', 
      status: 'Pending', 
      date: '2025-11-15', 
      province: 'Bagmati',
      description: 'Need birth certificate for passport application'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@example.com',
      phone: '+977 9851234567',
      serviceType: 'Citizenship Certificate', 
      category: 'Civil Document', 
      status: 'Approved', 
      date: '2025-11-14', 
      province: 'Lumbini',
      description: 'Citizenship certificate for bank account opening'
    },
    { 
      id: 3, 
      name: 'Ram Bahadur', 
      email: 'ram@example.com',
      phone: '+977 9861234567',
      serviceType: 'Road Repair Request', 
      category: 'Infrastructure', 
      status: 'In Progress', 
      date: '2025-11-10', 
      province: 'Sudurpaschim',
      description: 'Road damaged near community center, urgent repair needed'
    },
    { 
      id: 4, 
      name: 'Sita Sharma', 
      email: 'sita@example.com',
      phone: '+977 9871234567',
      serviceType: 'Marriage Certificate', 
      category: 'Civil Document', 
      status: 'Pending', 
      date: '2025-11-13', 
      province: 'Gandaki',
      description: 'Marriage certificate for visa application'
    },
    { 
      id: 5, 
      name: 'Hari Prasad', 
      email: 'hari@example.com',
      phone: '+977 9881234567',
      serviceType: 'Water Supply Issue', 
      category: 'Utilities', 
      status: 'Rejected', 
      date: '2025-11-12', 
      province: 'Koshi',
      description: 'No water supply for 3 days in our locality'
    },
    { 
      id: 6, 
      name: 'Maya Gurung', 
      email: 'maya@example.com',
      phone: '+977 9891234567',
      serviceType: 'Character Certificate', 
      category: 'Civil Document', 
      status: 'Approved', 
      date: '2025-11-11', 
      province: 'Bagmati',
      description: 'Character certificate for job application'
    },
    { 
      id: 7, 
      name: 'Krishna Thapa', 
      email: 'krishna@example.com',
      phone: '+977 9801234567',
      serviceType: 'Street Light Repair', 
      category: 'Infrastructure', 
      status: 'In Progress', 
      date: '2025-11-09', 
      province: 'Madhesh',
      description: 'Multiple street lights not working in ward 5'
    },
    { 
      id: 8, 
      name: 'Lakshmi Devi', 
      email: 'lakshmi@example.com',
      phone: '+977 9811234567',
      serviceType: 'Recommendation Letter', 
      category: 'Administrative', 
      status: 'Pending', 
      date: '2025-11-16', 
      province: 'Lumbini',
      description: 'Recommendation letter for scholarship application'
    },
  ]);

  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesStatus = filterStatus === 'All' || request.status === filterStatus;
    const matchesCategory = filterCategory === 'All' || request.category === filterCategory;
    const matchesSearch = request.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.serviceType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesCategory && matchesSearch;
  });

  // Change status
  const handleStatusChange = (id, newStatus) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
    setShowModal(false);
  };

  // View details
  const viewDetails = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Approved': return <CheckCircle className="w-4 h-4" />;
      case 'Pending': return <Clock className="w-4 h-4" />;
      case 'In Progress': return <Clock className="w-4 h-4" />;
      case 'Rejected': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  // Stats
  const stats = [
    { label: 'Total Requests', value: requests.length, color: 'bg-blue-500' },
    { label: 'Pending', value: requests.filter(r => r.status === 'Pending').length, color: 'bg-yellow-500' },
    { label: 'Approved', value: requests.filter(r => r.status === 'Approved').length, color: 'bg-green-500' },
    { label: 'In Progress', value: requests.filter(r => r.status === 'In Progress').length, color: 'bg-blue-500' },
  ];

  return (
    <div className="max-w-full overflow-hidden py-20">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
              <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 min-w-0">
            <div className="relative max-w-md">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Status Filter */}
            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="appearance-none px-3 py-2 pr-8 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="appearance-none px-3 py-2 pr-8 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Civil Document">Civil Document</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Utilities">Utilities</option>
                <option value="Administrative">Administrative</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Export Button */}
            <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm whitespace-nowrap">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 py-3 text-left w-8">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">ID</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Applicant</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Service Type</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Category</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Province</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="9" className="px-3 py-12 text-center text-gray-500 text-sm">
                    No service requests found
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 py-3">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-900 font-medium">#{request.id}</td>
                    <td className="px-3 py-3">
                      <div className="text-sm text-gray-900 font-medium">{request.name}</div>
                      <div className="text-xs text-gray-500 truncate max-w-[150px]">{request.email}</div>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-900">{request.serviceType}</td>
                    <td className="px-3 py-3 text-sm text-gray-600">{request.category}</td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        <span className="hidden sm:inline">{request.status}</span>
                      </span>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-600">{request.date}</td>
                    <td className="px-3 py-3 text-sm text-gray-600">{request.province}</td>
                    <td className="px-3 py-3">
                      <button
                        onClick={() => viewDetails(request)}
                        className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden lg:inline">View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          Showing {filteredRequests.length} of {requests.length} requests
        </p>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            Previous
          </button>
          <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            1
          </button>
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            2
          </button>
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            Next
          </button>
        </div>
      </div>

      {/* View/Edit Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">Service Request Details</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Request Info */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-3">Request Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Request ID</p>
                    <p className="text-sm font-medium text-gray-900">#{selectedRequest.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date Submitted</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Service Type</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.serviceType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Category</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.category}</p>
                  </div>
                </div>
              </div>

              {/* Applicant Info */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-3">Applicant Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Full Name</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Province</p>
                    <p className="text-sm font-medium text-gray-900">{selectedRequest.province}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-2">Description</h4>
                <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedRequest.description}
                </p>
              </div>

              {/* Current Status */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-2">Current Status</h4>
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${getStatusColor(selectedRequest.status)}`}>
                  {getStatusIcon(selectedRequest.status)}
                  {selectedRequest.status}
                </span>
              </div>

              {/* Change Status */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-3">Change Status</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => handleStatusChange(selectedRequest.id, 'Pending')}
                    className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-yellow-200 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors text-sm"
                  >
                    <Clock className="w-4 h-4" />
                    Set Pending
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedRequest.id, 'In Progress')}
                    className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors text-sm"
                  >
                    <Clock className="w-4 h-4" />
                    In Progress
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedRequest.id, 'Approved')}
                    className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-green-200 text-green-700 rounded-lg hover:bg-green-50 transition-colors text-sm"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedRequest.id, 'Rejected')}
                    className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}