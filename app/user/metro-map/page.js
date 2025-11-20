// ============================================
// FILE: app/user/metro-map/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import UserHeader from '@/components/user/user-header';
import { 
  MapPin, 
  Navigation, 
  AlertCircle, 
  Plus, 
  Filter, 
  Search, 
  Clock, 
  Users,
  Eye,
  Share2
} from 'lucide-react';

export default function UserMetroMapPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showIndicators, setShowIndicators] = useState(false);
  const [newReport, setNewReport] = useState({
    title: '',
    category: '',
    description: '',
    urgency: 'medium',
    location: '',
    photo: null
  });

  // Sample problem reports data
  const problemReports = [
    { 
      id: 1, 
      title: 'Road Damage - Major Potholes', 
      description: 'Large potholes causing traffic congestion and vehicle damage on main road. Multiple vehicles have reported damage to tires and suspension.',
      lat: 27.7172, 
      lng: 85.3240, 
      category: 'infrastructure', 
      urgency: 'high',
      reportedBy: 'Rajesh Sharma',
      date: '2025-11-15',
      photo: '/images/problems/road-damage.jpg',
      peopleAffected: 150,
      status: 'pending',
      upvotes: 23,
      comments: 8,
      userUpvoted: false
    },
    { 
      id: 2, 
      title: 'Water Supply Issue', 
      description: 'No water supply for 3 days in ward 5 area, affecting daily activities and hygiene. Residents are having to buy water from tankers.',
      lat: 27.6786, 
      lng: 85.3245, 
      category: 'utilities', 
      urgency: 'medium',
      reportedBy: 'Sita Gurung',
      date: '2025-11-14',
      photo: '/images/problems/water-issue.jpg',
      peopleAffected: 80,
      status: 'in-progress',
      upvotes: 15,
      comments: 12,
      userUpvoted: true
    },
    { 
      id: 3, 
      title: 'Street Light Not Working', 
      description: 'Multiple street lights out in residential area, safety concern at night. Children and elderly residents feel unsafe walking after dark.',
      lat: 27.6722, 
      lng: 85.4278, 
      category: 'infrastructure', 
      urgency: 'medium',
      reportedBy: 'Mohan Thapa',
      date: '2025-11-13',
      photo: '/images/problems/street-light.jpg',
      peopleAffected: 45,
      status: 'pending',
      upvotes: 31,
      comments: 5,
      userUpvoted: false
    },
    { 
      id: 4, 
      title: 'Garbage Accumulation', 
      description: 'Garbage not collected for 5 days, creating health hazard and bad odor. Stray animals are scattering waste around the area.',
      lat: 27.7151, 
      lng: 85.3123, 
      category: 'sanitation', 
      urgency: 'high',
      reportedBy: 'Priya Shrestha',
      date: '2025-11-16',
      photo: '/images/problems/garbage.jpg',
      peopleAffected: 200,
      status: 'reported',
      upvotes: 42,
      comments: 15,
      userUpvoted: false
    },
    { 
      id: 5, 
      title: 'Drainage Blockage', 
      description: 'Main drainage blocked causing water logging during rain. Last rainfall caused flooding in nearby houses.',
      lat: 27.7218, 
      lng: 85.3621, 
      category: 'infrastructure', 
      urgency: 'medium',
      reportedBy: 'Hari Pandey',
      date: '2025-11-12',
      photo: '/images/problems/drainage.jpg',
      peopleAffected: 120,
      status: 'resolved',
      upvotes: 18,
      comments: 7,
      userUpvoted: true
    },
    { 
      id: 6, 
      title: 'Public Park Maintenance', 
      description: 'Children play equipment broken and grass overgrown. Swings and slides need repair, benches are damaged.',
      lat: 27.7156, 
      lng: 85.2889, 
      category: 'public-space', 
      urgency: 'low',
      reportedBy: 'Anita Karki',
      date: '2025-11-11',
      photo: '/images/problems/park.jpg',
      peopleAffected: 60,
      status: 'pending',
      upvotes: 9,
      comments: 3,
      userUpvoted: false
    },
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Issues', color: 'bg-gray-500' },
    { id: 'infrastructure', name: 'Infrastructure', color: 'bg-blue-500' },
    { id: 'utilities', name: 'Utilities', color: 'bg-purple-500' },
    { id: 'sanitation', name: 'Sanitation', color: 'bg-red-500' },
    { id: 'public-space', name: 'Public Space', color: 'bg-green-500' },
    { id: 'safety', name: 'Safety', color: 'bg-orange-500' }
  ];

  // Filter problems based on search and category
  const filteredProblems = problemReports.filter(problem =>
    (selectedCategory === 'all' || problem.category === selectedCategory) &&
    (problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     problem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
     problem.reportedBy.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Get urgency color
  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  // Get status color and text
  const getStatusInfo = (status) => {
    switch(status) {
      case 'pending': return { color: 'bg-yellow-100 text-yellow-800', text: 'Under Review' };
      case 'in-progress': return { color: 'bg-blue-100 text-blue-800', text: 'In Progress' };
      case 'resolved': return { color: 'bg-green-100 text-green-800', text: 'Resolved' };
      case 'reported': return { color: 'bg-gray-100 text-gray-800', text: 'Reported' };
      default: return { color: 'bg-gray-100 text-gray-800', text: 'Reported' };
    }
  };

  // Handle upvote
  const handleUpvote = (problemId) => {
    // In a real app, this would make an API call
    console.log('Upvoted problem:', problemId);
  };

  // Handle report submission
  const handleSubmitReport = (e) => {
    e.preventDefault();
    // In a real app, this would make an API call
    console.log('New report submitted:', newReport);
    setShowReportModal(false);
    setNewReport({
      title: '',
      category: '',
      description: '',
      urgency: 'medium',
      location: '',
      photo: null
    });
  };

  // Initialize map
  useEffect(() => {
    const initMap = async () => {
      // Dynamically import Leaflet only on client side
      const L = await import('leaflet');
      
      // Fix for default markers in Next.js
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });

      // Create map
      const map = L.map('user-metro-map').setView([27.7172, 85.3240], 12);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      // Add problem markers
      problemReports.forEach(problem => {
        const urgencyColor = getUrgencyColor(problem.urgency);
        const statusInfo = getStatusInfo(problem.status);
        
        const marker = L.marker([problem.lat, problem.lng])
          .addTo(map)
          .bindPopup(`
            <div class="w-80 p-4">
              <div class="flex items-start justify-between mb-3">
                <h3 class="font-semibold text-gray-900 text-lg">${problem.title}</h3>
                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}">
                  ${statusInfo.text}
                </span>
              </div>
              
              ${problem.photo ? `
                <div class="mb-3">
                  <img src="${problem.photo}" alt="${problem.title}" class="w-full h-32 object-cover rounded-lg" />
                </div>
              ` : ''}
              
              <p class="text-sm text-gray-600 mb-3">${problem.description}</p>
              
              <div class="grid grid-cols-2 gap-3 text-sm mb-3">
                <div class="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span class="text-gray-700">${problem.reportedBy}</span>
                </div>
                <div class="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span class="text-gray-700">${problem.date}</span>
                </div>
              </div>
              
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                  <div class="w-3 h-3 ${urgencyColor} rounded-full"></div>
                  <span class="text-xs text-gray-600">${problem.urgency} urgency</span>
                </div>
                <span class="text-xs text-gray-600">${problem.peopleAffected} people affected</span>
              </div>
              
              <div class="flex items-center justify-between text-sm">
                <button onclick="handleUserUpvote(${problem.id})" 
                  class="flex items-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors ${problem.userUpvoted ? 'text-blue-600' : ''}">
                  <span>▲</span>
                  <span>${problem.upvotes}</span>
                </button>
                <button onclick="handleViewProblemDetails(${problem.id})" 
                  class="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                <button onclick="handleShareProblem(${problem.id})" 
                  class="flex items-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          `);

        // Set custom marker based on urgency
        marker.setIcon(
          L.icon({
            iconUrl: 'data:image/svg+xml;base64,' + btoa(`
              <svg width="32" height="41" viewBox="0 0 32 41" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 1C8.3 1 2 7.3 2 15C2 23.7 16 41 16 41S30 23.7 30 15C30 7.3 23.7 1 16 1Z" 
                      fill="${urgencyColor === 'bg-red-500' ? '#EF4444' : urgencyColor === 'bg-yellow-500' ? '#F59E0B' : '#10B981'}" 
                      stroke="#fff" stroke-width="2"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">!</text>
              </svg>
            `),
            iconSize: [32, 41],
            iconAnchor: [16, 41],
          })
        );

        // Add click handler for details
        marker.on('popupopen', () => {
          setSelectedProblem(problem);
        });
      });

      setIsMapLoaded(true);
    };

    // Add global functions for popup buttons
    if (typeof window !== 'undefined') {
      window.handleUserUpvote = (problemId) => {
        const problem = problemReports.find(p => p.id === problemId);
        console.log('Upvoted problem:', problem);
        // Implement upvote logic
      };

      window.handleViewProblemDetails = (problemId) => {
        const problem = problemReports.find(p => p.id === problemId);
        setSelectedProblem(problem);
      };

      window.handleShareProblem = (problemId) => {
        const problem = problemReports.find(p => p.id === problemId);
        console.log('Share problem:', problem);
        // Implement share logic
      };
    }

    initMap();
  }, []);

  return (
    <>
      <UserHeader title="Community Issues Map" />
      <div className="pt-16">
        <div className="h-screen w-full flex flex-col">
          
          {/* Search and Controls Bar */}
          <div className="bg-white border-b border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 max-w-2xl">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Community Issues Map</h1>
                <p className="text-gray-600">Report and track local problems in your area</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[300px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search issues, locations, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {/* Report Problem Button */}
                  <button 
                    onClick={() => setShowReportModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    Report a Problem
                  </button>

                  {/* Indicators Button */}
                  <button 
                    onClick={() => setShowIndicators(!showIndicators)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors text-sm font-medium whitespace-nowrap ${
                      showIndicators 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4" />
                    Indicators
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className={`w-2 h-2 ${category.color} rounded-full`}></div>
                  {category.name}
                </button>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>High Urgency: {problemReports.filter(p => p.urgency === 'high').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Medium Urgency: {problemReports.filter(p => p.urgency === 'medium').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Low Urgency: {problemReports.filter(p => p.urgency === 'low').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Total Reports: {problemReports.length}</span>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="flex-1 relative">
            <div 
              id="user-metro-map" 
              className="w-full h-full"
            />
            
            {/* Loading Overlay */}
            {!isMapLoaded && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading community issues map...</p>
                </div>
              </div>
            )}

            {/* Map Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 min-w-[220px]">
              <h4 className="font-semibold text-gray-900 mb-3">Issue Urgency</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">High Urgency</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Medium Urgency</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Low Urgency</span>
                </div>
              </div>
            </div>

            {/* Search Results Panel */}
            {searchQuery && (
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-md max-h-96 overflow-y-auto">
                <h4 className="font-semibold text-gray-900 mb-3">Search Results</h4>
                {filteredProblems.length === 0 ? (
                  <p className="text-sm text-gray-500">No issues found</p>
                ) : (
                  <div className="space-y-3">
                    {filteredProblems.map(problem => (
                      <div 
                        key={problem.id} 
                        className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer border border-gray-100"
                        onClick={() => setSelectedProblem(problem)}
                      >
                        <div className={`w-3 h-3 ${getUrgencyColor(problem.urgency)} rounded-full mt-1 flex-shrink-0`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{problem.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{problem.reportedBy} • {problem.date}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(problem.status).color}`}>
                              {getStatusInfo(problem.status).text}
                            </span>
                            <span className="text-xs text-gray-500">{problem.upvotes} upvotes</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Indicators Panel */}
            {showIndicators && (
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-md max-h-96 overflow-y-auto">
                <h4 className="font-semibold text-gray-900 mb-3">Community Indicators</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h5 className="font-medium text-blue-900 mb-2">Response Time</h5>
                    <p className="text-sm text-blue-700">Average: 3.2 days</p>
                    <div className="w-full bg-blue-200 rounded-full h-2 mt-1">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h5 className="font-medium text-green-900 mb-2">Resolution Rate</h5>
                    <p className="text-sm text-green-700">68% of issues resolved</p>
                    <div className="w-full bg-green-200 rounded-full h-2 mt-1">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '68%'}}></div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h5 className="font-medium text-purple-900 mb-2">Community Engagement</h5>
                    <p className="text-sm text-purple-700">142 active reporters this month</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-purple-600">
                      <span>▲ 12% from last month</span>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <h5 className="font-medium text-orange-900 mb-2">Hotspot Areas</h5>
                    <div className="space-y-1 text-sm text-orange-700">
                      <div className="flex justify-between">
                        <span>Ward 5</span>
                        <span>23 issues</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ward 7</span>
                        <span>18 issues</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ward 3</span>
                        <span>15 issues</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Report Problem Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">Report a Problem</h3>
              <p className="text-gray-600 text-sm mt-1">Help improve your community by reporting issues</p>
            </div>

            <form onSubmit={handleSubmitReport} className="p-6 space-y-6">
              {/* Problem Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Problem Title *
                </label>
                <input
                  type="text"
                  value={newReport.title}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  placeholder="Brief description of the problem..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
              </div>

              {/* Category and Urgency */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={newReport.category}
                    onChange={(e) => setNewReport({ ...newReport, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="infrastructure">Infrastructure</option>
                    <option value="utilities">Utilities</option>
                    <option value="sanitation">Sanitation</option>
                    <option value="public-space">Public Space</option>
                    <option value="safety">Safety</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level *
                  </label>
                  <select
                    value={newReport.urgency}
                    onChange={(e) => setNewReport({ ...newReport, urgency: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={newReport.location}
                  onChange={(e) => setNewReport({ ...newReport, location: e.target.value })}
                  placeholder="Street address or landmark..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detailed Description *
                </label>
                <textarea
                  value={newReport.description}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                  rows={4}
                  placeholder="Please provide detailed information about the problem, including how it affects the community..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                  required
                />
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add Photo (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload a photo to help describe the problem
                  </p>
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    Choose File
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Maximum file size: 5MB. Supported formats: JPG, PNG
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
        integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
        crossOrigin=""
      />
    </>
  );
}