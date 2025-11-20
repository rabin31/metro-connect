// ============================================
// FILE: app/admin/metro-map/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { Search, Filter, MapPin, Navigation, Layers, User, Calendar } from 'lucide-react';

export default function MetroMapPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLayer, setSelectedLayer] = useState('all');
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);

  // Sample problem reports data with photos and details
  const problemReports = [
    { 
      id: 1, 
      title: 'Road Damage - Major Potholes', 
      description: 'Large potholes causing traffic congestion and vehicle damage on main road',
      lat: 27.7172, 
      lng: 85.3240, 
      type: 'infrastructure', 
      severity: 'high',
      reportedBy: 'Rajesh Sharma',
      date: '2025-11-15',
      photo: '/images/problems/road-damage.jpg',
      peopleAffected: 150,
      status: 'pending'
    },
    { 
      id: 2, 
      title: 'Water Supply Issue', 
      description: 'No water supply for 3 days in ward 5 area, affecting daily activities',
      lat: 27.6786, 
      lng: 85.3245, 
      type: 'utilities', 
      severity: 'medium',
      reportedBy: 'Sita Gurung',
      date: '2025-11-14',
      photo: '/images/problems/water-issue.jpg',
      peopleAffected: 80,
      status: 'in-progress'
    },
    { 
      id: 3, 
      title: 'Street Light Not Working', 
      description: 'Multiple street lights out in residential area, safety concern at night',
      lat: 27.6722, 
      lng: 85.4278, 
      type: 'infrastructure', 
      severity: 'medium',
      reportedBy: 'Mohan Thapa',
      date: '2025-11-13',
      photo: '/images/problems/street-light.jpg',
      peopleAffected: 45,
      status: 'pending'
    },
    { 
      id: 4, 
      title: 'Garbage Accumulation', 
      description: 'Garbage not collected for 5 days, creating health hazard',
      lat: 27.7151, 
      lng: 85.3123, 
      type: 'sanitation', 
      severity: 'high',
      reportedBy: 'Priya Shrestha',
      date: '2025-11-16',
      photo: '/images/problems/garbage.jpg',
      peopleAffected: 200,
      status: 'reported'
    },
    { 
      id: 5, 
      title: 'Drainage Blockage', 
      description: 'Main drainage blocked causing water logging during rain',
      lat: 27.7218, 
      lng: 85.3621, 
      type: 'infrastructure', 
      severity: 'medium',
      reportedBy: 'Hari Pandey',
      date: '2025-11-12',
      photo: '/images/problems/drainage.jpg',
      peopleAffected: 120,
      status: 'resolved'
    },
    { 
      id: 6, 
      title: 'Public Park Maintenance', 
      description: 'Children play equipment broken and grass overgrown',
      lat: 27.7156, 
      lng: 85.2889, 
      type: 'public-space', 
      severity: 'low',
      reportedBy: 'Anita Karki',
      date: '2025-11-11',
      photo: '/images/problems/park.jpg',
      peopleAffected: 60,
      status: 'pending'
    },
  ];

  // Filter problems based on search
  const filteredProblems = problemReports.filter(problem =>
    problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    problem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    problem.reportedBy.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get severity color
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'reported': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
      const map = L.map('metro-map').setView([27.7172, 85.3240], 12);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      // Add problem markers
      problemReports.forEach(problem => {
        const severityColor = getSeverityColor(problem.severity);
        const statusColor = getStatusColor(problem.status);
        
        const marker = L.marker([problem.lat, problem.lng])
          .addTo(map)
          .bindPopup(`
            <div class="w-80 p-4">
              <div class="flex items-start justify-between mb-3">
                <h3 class="font-semibold text-gray-900 text-lg">${problem.title}</h3>
                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColor}">
                  ${problem.status.replace('-', ' ')}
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
                  <User className="w-4 h-4 text-gray-400" />
                  <span class="text-gray-700">${problem.reportedBy}</span>
                </div>
                <div class="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span class="text-gray-700">${problem.date}</span>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <div class="w-3 h-3 ${severityColor} rounded-full"></div>
                  <span class="text-xs text-gray-600">${problem.severity} severity</span>
                </div>
                <span class="text-xs text-gray-600">${problem.peopleAffected} people affected</span>
              </div>
              
              <div class="mt-4 flex gap-2">
                <button onclick="handleViewDetails(${problem.id})" 
                  class="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                  View Details
                </button>
                <button onclick="handleAssignTeam(${problem.id})" 
                  class="flex-1 px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors">
                  Assign Team
                </button>
              </div>
            </div>
          `);
        
        // Set custom marker based on severity
        marker.setIcon(
          L.icon({
            iconUrl: 'data:image/svg+xml;base64,' + btoa(`
              <svg width="32" height="41" viewBox="0 0 32 41" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 1C8.3 1 2 7.3 2 15C2 23.7 16 41 16 41S30 23.7 30 15C30 7.3 23.7 1 16 1Z" 
                      fill="${severityColor === 'bg-red-500' ? '#EF4444' : severityColor === 'bg-yellow-500' ? '#F59E0B' : '#10B981'}" 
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
      window.handleViewDetails = (problemId) => {
        const problem = problemReports.find(p => p.id === problemId);
        setSelectedProblem(problem);
        // You can open a modal or navigate to details page here
        console.log('View details for problem:', problem);
      };

      window.handleAssignTeam = (problemId) => {
        const problem = problemReports.find(p => p.id === problemId);
        console.log('Assign team to problem:', problem);
        // Implement team assignment logic here
      };
    }

    initMap();
  }, []);

  return (
    <>
      <AdminHeader title="Problem Reports Map" />
      <div className="pt-16">
        <div className="h-screen w-full flex flex-col">
          
          {/* Search and Controls Bar */}
          <div className="bg-white border-b border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 max-w-2xl">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Problem Reports Map</h1>
                <p className="text-gray-600">Monitor and manage reported problems across the city</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[300px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search problems, locations, or reporters..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                {/* Map Controls */}
                <div className="flex gap-3">
                  {/* Layer Filter */}
                  <div className="relative">
                    <select
                      value={selectedLayer}
                      onChange={(e) => setSelectedLayer(e.target.value)}
                      className="appearance-none px-4 py-3 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer min-w-[140px]"
                    >
                      <option value="all">All Problems</option>
                      <option value="infrastructure">Infrastructure</option>
                      <option value="utilities">Utilities</option>
                      <option value="sanitation">Sanitation</option>
                      <option value="public-space">Public Space</option>
                    </select>
                    <Layers className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                  </div>

                  {/* Current Location */}
                  <button className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm whitespace-nowrap">
                    <Navigation className="w-4 h-4" />
                    My Location
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>High Priority: {problemReports.filter(p => p.severity === 'high').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Medium Priority: {problemReports.filter(p => p.severity === 'medium').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Low Priority: {problemReports.filter(p => p.severity === 'low').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span>Total Reports: {problemReports.length}</span>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="flex-1 relative">
            <div 
              id="metro-map" 
              className="w-full h-full"
            />
            
            {/* Loading Overlay */}
            {!isMapLoaded && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading problem reports map...</p>
                </div>
              </div>
            )}

            {/* Map Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 min-w-[220px]">
              <h4 className="font-semibold text-gray-900 mb-3">Problem Severity</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">High Priority</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Medium Priority</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Low Priority</span>
                </div>
              </div>
            </div>

            {/* Search Results Panel */}
            {searchQuery && (
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-md max-h-96 overflow-y-auto">
                <h4 className="font-semibold text-gray-900 mb-3">Search Results</h4>
                {filteredProblems.length === 0 ? (
                  <p className="text-sm text-gray-500">No problems found</p>
                ) : (
                  <div className="space-y-3">
                    {filteredProblems.map(problem => (
                      <div 
                        key={problem.id} 
                        className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer border border-gray-100"
                        onClick={() => setSelectedProblem(problem)}
                      >
                        <div className={`w-3 h-3 ${getSeverityColor(problem.severity)} rounded-full mt-1 flex-shrink-0`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{problem.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{problem.reportedBy} • {problem.date}</p>
                          <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(problem.status)}`}>
                            {problem.status.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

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