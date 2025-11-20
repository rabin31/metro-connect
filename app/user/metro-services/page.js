'use client';

import React, { useState } from 'react';
import { 
  FileText,
  Upload,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Plus,
  MapPin,
  Calendar
} from 'lucide-react';

export default function UserServicesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newRequest, setNewRequest] = useState({
    serviceType: '',
    category: '',
    province: '',
    urgency: 'medium',
    description: '',
    documents: []
  });

  // Sample user service requests
  const [userRequests, setUserRequests] = useState([
    { 
      id: 1, 
      serviceType: 'Birth Certificate', 
      category: 'Civil Document', 
      status: 'Pending', 
      date: '2025-11-15', 
      province: 'Bagmati',
      description: 'Need birth certificate for passport application',
      trackingId: 'BC-2025-001',
      estimatedTime: '5-7 business days',
      lastUpdate: '2025-11-15 10:30 AM'
    },
    { 
      id: 2, 
      serviceType: 'Citizenship Certificate', 
      category: 'Civil Document', 
      status: 'Approved', 
      date: '2025-11-14', 
      province: 'Lumbini',
      description: 'Citizenship certificate for bank account opening',
      trackingId: 'CC-2025-045',
      estimatedTime: 'Completed',
      lastUpdate: '2025-11-18 02:15 PM'
    },
    { 
      id: 3, 
      serviceType: 'Road Repair Request', 
      category: 'Infrastructure', 
      status: 'In Progress', 
      date: '2025-11-10', 
      province: 'Sudurpaschim',
      description: 'Road damaged near community center, urgent repair needed',
      trackingId: 'IR-2025-123',
      estimatedTime: '15-20 business days',
      lastUpdate: '2025-11-16 09:45 AM'
    },
    { 
      id: 4, 
      serviceType: 'Marriage Certificate', 
      category: 'Civil Document', 
      status: 'Pending', 
      date: '2025-11-13', 
      province: 'Gandaki',
      description: 'Marriage certificate for visa application',
      trackingId: 'MC-2025-078',
      estimatedTime: '7-10 business days',
      lastUpdate: '2025-11-15 03:20 PM'
    },
  ]);

  // Available services
  const availableServices = [
    {
      category: 'Civil Documents',
      services: [
        { id: 1, name: 'Birth Certificate', description: 'Official birth registration document', processingTime: '5-7 days', fee: 'NPR 500' },
        { id: 2, name: 'Citizenship Certificate', description: 'Nepali citizenship certificate', processingTime: '10-15 days', fee: 'NPR 1000' },
        { id: 3, name: 'Marriage Certificate', description: 'Official marriage registration', processingTime: '7-10 days', fee: 'NPR 700' },
        { id: 4, name: 'Character Certificate', description: 'Police character certificate', processingTime: '3-5 days', fee: 'NPR 300' },
      ]
    },
    {
      category: 'Infrastructure Services',
      services: [
        { id: 5, name: 'Road Repair Request', description: 'Request for road maintenance and repair', processingTime: '15-20 days', fee: 'Free' },
        { id: 6, name: 'Street Light Repair', description: 'Report malfunctioning street lights', processingTime: '7-10 days', fee: 'Free' },
        { id: 7, name: 'Water Supply Issue', description: 'Report water supply problems', processingTime: '5-7 days', fee: 'Free' },
      ]
    },
    {
      category: 'Administrative Services',
      services: [
        { id: 8, name: 'Recommendation Letter', description: 'Official recommendation letter', processingTime: '3-5 days', fee: 'NPR 200' },
        { id: 9, name: 'Income Certificate', description: 'Official income verification', processingTime: '5-7 days', fee: 'NPR 400' },
      ]
    }
  ];

  const provinces = [
    'Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpaschim'
  ];

  // Filter requests based on active tab and search
  const filteredRequests = userRequests.filter(request => {
    const matchesTab = activeTab === 'all' || request.status.toLowerCase() === activeTab.toLowerCase();
    const matchesSearch = request.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         request.trackingId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch(status) {
      case 'Approved':
        return { color: 'bg-green-100 text-green-700 border-green-200', icon: <CheckCircle className="w-4 h-4" /> };
      case 'Pending':
        return { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: <Clock className="w-4 h-4" /> };
      case 'In Progress':
        return { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: <Clock className="w-4 h-4" /> };
      case 'Rejected':
        return { color: 'bg-red-100 text-red-700 border-red-200', icon: <XCircle className="w-4 h-4" /> };
      default:
        return { color: 'bg-gray-100 text-gray-700 border-gray-200', icon: <Clock className="w-4 h-4" /> };
    }
  };

  // Handle new request submission
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    const newRequestObj = {
      id: userRequests.length + 1,
      ...newRequest,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      trackingId: `SR-2025-${String(userRequests.length + 1).padStart(3, '0')}`,
      estimatedTime: '5-7 business days',
      lastUpdate: new Date().toLocaleString()
    };

    setUserRequests([newRequestObj, ...userRequests]);
    setShowRequestModal(false);
    setNewRequest({
      serviceType: '',
      category: '',
      province: '',
      urgency: 'medium',
      description: '',
      documents: []
    });
  };

  // Stats for user
  const userStats = [
    { label: 'Total Requests', value: userRequests.length, color: 'bg-blue-500' },
    { label: 'Pending', value: userRequests.filter(r => r.status === 'Pending').length, color: 'bg-yellow-500' },
    { label: 'Approved', value: userRequests.filter(r => r.status === 'Approved').length, color: 'bg-green-500' },
    { label: 'In Progress', value: userRequests.filter(r => r.status === 'In Progress').length, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-full overflow-hidden py-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">My Service Requests</h1>
          <p className="text-gray-600">Track and manage your government service applications</p>
        </div>
        <button
          onClick={() => setShowRequestModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4 lg:mt-0"
        >
          <Plus className="w-5 h-5" />
          New Service Request
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {userStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
              <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                <FileText className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs and Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'in progress', 'approved', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex-1 min-w-0">
            <div className="relative max-w-md ml-auto">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by service or tracking ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No service requests found</h3>
            <p className="text-gray-600 mb-4">You haven't submitted any service requests yet.</p>
            <button
              onClick={() => setShowRequestModal(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Your First Request
            </button>
          </div>
        ) : (
          filteredRequests.map((request) => {
            const statusInfo = getStatusInfo(request.status);
            return (
              <div key={request.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">{request.serviceType}</h3>
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${statusInfo.color}`}>
                        {statusInfo.icon}
                        {request.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <FileText className="w-4 h-4" />
                        <span>Tracking ID: <strong>{request.trackingId}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Submitted: {request.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{request.province}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{request.estimatedTime}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mt-3 text-sm">{request.description}</p>
                    
                    <div className="mt-3 text-xs text-gray-500">
                      Last updated: {request.lastUpdate}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium">
                      View Details
                    </button>
                    <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium">
                      Download
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* New Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">New Service Request</h3>
              <p className="text-gray-600 text-sm mt-1">Submit a request for government services and certificates</p>
            </div>

            <form onSubmit={handleSubmitRequest} className="p-6 space-y-6">
              {/* Service Selection */}
              <div>
                <h4 className="text-sm font-medium text-gray-600 mb-4">Select Service Type</h4>
                <div className="space-y-6">
                  {availableServices.map((categoryGroup) => (
                    <div key={categoryGroup.category}>
                      <h5 className="font-medium text-gray-900 mb-3">{categoryGroup.category}</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {categoryGroup.services.map((service) => (
                          <div
                            key={service.id}
                            onClick={() => setNewRequest({
                              ...newRequest,
                              serviceType: service.name,
                              category: categoryGroup.category
                            })}
                            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              newRequest.serviceType === service.name
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h6 className="font-medium text-gray-900">{service.name}</h6>
                              <span className="text-xs font-medium text-green-600">{service.fee}</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                            <div className="flex justify-between items-center text-xs text-gray-500">
                              <span>Processing: {service.processingTime}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Request Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Province
                  </label>
                  <select
                    value={newRequest.province}
                    onChange={(e) => setNewRequest({ ...newRequest, province: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  >
                    <option value="">Select Province</option>
                    {provinces.map(province => (
                      <option key={province} value={province}>{province}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level
                  </label>
                  <select
                    value={newRequest.urgency}
                    onChange={(e) => setNewRequest({ ...newRequest, urgency: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newRequest.description}
                  onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                  rows={4}
                  placeholder="Please provide detailed information about your request..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                  required
                />
              </div>

              {/* Document Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supporting Documents (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Drag and drop files here, or click to browse
                  </p>
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    Browse Files
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Maximum file size: 10MB. Supported formats: PDF, JPG, PNG
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}