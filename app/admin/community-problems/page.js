// ============================================
// FILE: app/admin/community-problems/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { 
  Search, 
  Filter, 
  ThumbsUp, 
  ThumbsDown, 
  MessageCircle, 
  CheckCircle, 
  XCircle, 
  Clock,
  MapPin,
  User,
  Calendar,
  Image as ImageIcon,
  Send,
  AlertTriangle,
  Wrench,
  CheckSquare,
  Map,
  List,
  Navigation,
  Layers
} from 'lucide-react';

export default function CommunityProblemsPage() {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [problems, setProblems] = useState([
    {
      id: 1,
      title: 'Major Road Damage on Main Street',
      description: 'Large potholes and road surface damage causing traffic congestion and vehicle damage. This has been ongoing for 2 weeks and getting worse with recent rains.',
      location: 'New Road, Kathmandu',
      reportedBy: {
        name: 'Rajesh Sharma',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-15',
      time: '14:30',
      images: [
        'https://images.pexels.com/photos/1058759/pexels-photo-1058759.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Infrastructure',
      severity: 'High',
      status: 'pending',
      agrees: 24,
      disagrees: 3,
      comments: [
        {
          id: 1,
          user: 'Sita Gurung',
          text: 'I also faced this issue yesterday. My scooter got damaged.',
          time: '2 hours ago',
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
        }
      ],
      peopleAffected: 150,
      coordinates: { lat: 27.7172, lng: 85.3240 }
    },
    {
      id: 2,
      title: 'Water Supply Disruption',
      description: 'No water supply in Ward 5 for the past 3 days. Affecting daily activities and hygiene.',
      location: 'Baneshwor, Kathmandu',
      reportedBy: {
        name: 'Priya Shrestha',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: false
      },
      date: '2025-11-14',
      time: '09:15',
      images: [
        'https://images.pexels.com/photos/6608313/pexels-photo-6608313.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Utilities',
      severity: 'High',
      status: 'approved',
      agrees: 42,
      disagrees: 1,
      comments: [],
      peopleAffected: 200,
      coordinates: { lat: 27.6786, lng: 85.3245 }
    },
    {
      id: 3,
      title: 'Street Lights Not Working',
      description: 'Multiple street lights out in residential area near community park. Safety concern for evening walkers and children.',
      location: 'Jawalakhel, Lalitpur',
      reportedBy: {
        name: 'Anil Karki',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-13',
      time: '18:45',
      images: [
        'https://images.pexels.com/photos/356807/pexels-photo-356807.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Infrastructure',
      severity: 'Medium',
      status: 'in-progress',
      agrees: 18,
      disagrees: 2,
      comments: [],
      peopleAffected: 80,
      coordinates: { lat: 27.6722, lng: 85.4278 }
    },
    {
      id: 4,
      title: 'Garbage Accumulation in Public Area',
      description: 'Garbage not collected for 5 days near local market. Creating health hazard and bad odor.',
      location: 'Asan, Kathmandu',
      reportedBy: {
        name: 'Sunita Maharjan',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-16',
      time: '11:20',
      images: [
        'https://images.pexels.com/photos/6214477/pexels-photo-6214477.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Sanitation',
      severity: 'High',
      status: 'rejected',
      agrees: 35,
      disagrees: 8,
      comments: [],
      rejectionReason: 'Already assigned to cleaning team. Work scheduled for tomorrow.',
      peopleAffected: 120,
      coordinates: { lat: 27.7151, lng: 85.3123 }
    },
    {
      id: 5,
      title: 'Public Park Maintenance Needed',
      description: 'Playground equipment broken and grass overgrown in community park. Children safety concern.',
      location: 'Community Park, Patan',
      reportedBy: {
        name: 'Mohan Thapa',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-12',
      time: '15:30',
      images: [
        'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/247599/pexels-photo-247599.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Public Space',
      severity: 'Medium',
      status: 'pending',
      agrees: 31,
      disagrees: 2,
      comments: [
        {
          id: 1,
          user: 'Admin Team',
          text: 'We have forwarded this to the parks department for assessment.',
          time: '1 day ago',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
        }
      ],
      peopleAffected: 85,
      coordinates: { lat: 27.6667, lng: 85.3167 }
    },
    {
      id: 6,
      title: 'Drainage System Blockage',
      description: 'Main drainage channel blocked causing water logging during rain. Mosquito breeding concern.',
      location: 'Koteshwor, Kathmandu',
      reportedBy: {
        name: 'Bikram Gurung',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: false
      },
      date: '2025-11-17',
      time: '08:45',
      images: [
        'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Infrastructure',
      severity: 'High',
      status: 'in-progress',
      agrees: 28,
      disagrees: 1,
      comments: [],
      peopleAffected: 95,
      coordinates: { lat: 27.6789, lng: 85.3456 }
    },
    {
      id: 7,
      title: 'Broken Public Benches',
      description: 'Several public benches damaged in bus stop area. Elderly and disabled people affected.',
      location: 'Bus Park, Kathmandu',
      reportedBy: {
        name: 'Laxmi Devi',
        avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-11',
      time: '10:20',
      images: [
        'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Public Space',
      severity: 'Medium',
      status: 'completed',
      agrees: 19,
      disagrees: 0,
      comments: [
        {
          id: 1,
          user: 'Admin Team',
          text: 'Benches have been repaired and installed.',
          time: '2 days ago',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
        }
      ],
      peopleAffected: 45,
      coordinates: { lat: 27.7000, lng: 85.3123 }
    },
    {
      id: 8,
      title: 'Illegal Advertisement Boards',
      description: 'Multiple illegal advertisement boards installed on public property. Visual pollution and safety hazard.',
      location: 'Thamel, Kathmandu',
      reportedBy: {
        name: 'Sanjay Kumar',
        avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
        verified: true
      },
      date: '2025-11-18',
      time: '14:15',
      images: [
        'https://images.pexels.com/photos/313690/pexels-photo-313690.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/259165/pexels-photo-259165.jpeg?auto=compress&cs=tinysrgb&w=600'
      ],
      category: 'Public Space',
      severity: 'Low',
      status: 'pending',
      agrees: 12,
      disagrees: 5,
      comments: [],
      peopleAffected: 60,
      coordinates: { lat: 27.7145, lng: 85.3128 }
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [newComment, setNewComment] = useState('');
  const [expandedComments, setExpandedComments] = useState({});
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // Filter problems
  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         problem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         problem.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || problem.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || problem.category === filterCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Handle agree/disagree
  const handleVote = (problemId, type) => {
    setProblems(problems.map(problem => {
      if (problem.id === problemId) {
        if (type === 'agree') {
          return { ...problem, agrees: problem.agrees + 1 };
        } else {
          return { ...problem, disagrees: problem.disagrees + 1 };
        }
      }
      return problem;
    }));
  };

  // Handle comment
  const handleComment = (problemId) => {
    if (!newComment.trim()) return;
    
    setProblems(problems.map(problem => {
      if (problem.id === problemId) {
        const newCommentObj = {
          id: problem.comments.length + 1,
          user: 'Admin User',
          text: newComment,
          time: 'Just now',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
        };
        return { 
          ...problem, 
          comments: [...problem.comments, newCommentObj] 
        };
      }
      return problem;
    }));
    
    setNewComment('');
  };

  // Handle admin actions
  const handleAdminAction = (problemId, action, reason = '') => {
    setProblems(problems.map(problem => {
      if (problem.id === problemId) {
        return { 
          ...problem, 
          status: action,
          ...(action === 'rejected' && { rejectionReason: reason })
        };
      }
      return problem;
    }));
    
    setShowActionModal(false);
    setRejectionReason('');
  };

  // Open action modal
  const openActionModal = (problem, action) => {
    setSelectedProblem(problem);
    setActionType(action);
    setShowActionModal(true);
  };

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch(status) {
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Pending Review' };
      case 'approved':
        return { color: 'bg-blue-100 text-blue-800', icon: CheckCircle, label: 'Approved' };
      case 'in-progress':
        return { color: 'bg-purple-100 text-purple-800', icon: Wrench, label: 'In Progress' };
      case 'completed':
        return { color: 'bg-green-100 text-green-800', icon: CheckSquare, label: 'Completed' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rejected' };
      default:
        return { color: 'bg-gray-100 text-gray-800', icon: Clock, label: 'Unknown' };
    }
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'High': return 'bg-red-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  // Toggle comments
  const toggleComments = (problemId) => {
    setExpandedComments(prev => ({
      ...prev,
      [problemId]: !prev[problemId]
    }));
  };

  // Initialize map
  useEffect(() => {
    if (viewMode === 'map') {
      const initMap = async () => {
        const L = await import('leaflet');
        
        // Fix for default markers in Next.js
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });

        // Create map
        const map = L.map('problems-map').setView([27.7172, 85.3240], 12);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 18,
        }).addTo(map);

        // Add problem markers
        problems.forEach(problem => {
          const severityColor = getSeverityColor(problem.severity);
          const statusInfo = getStatusInfo(problem.status);
          
          const marker = L.marker([problem.coordinates.lat, problem.coordinates.lng])
            .addTo(map)
            .bindPopup(`
              <div class="w-80 p-4">
                <div class="flex items-start justify-between mb-3">
                  <h3 class="font-semibold text-gray-900 text-lg">${problem.title}</h3>
                  <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}">
                    ${statusInfo.label}
                  </span>
                </div>
                
                ${problem.images && problem.images.length > 0 ? `
                  <div class="mb-3">
                    <img src="${problem.images[0]}" alt="${problem.title}" class="w-full h-32 object-cover rounded-lg" />
                  </div>
                ` : ''}
                
                <p class="text-sm text-gray-600 mb-3">${problem.description}</p>
                
                <div class="grid grid-cols-2 gap-3 text-sm mb-3">
                  <div class="flex items-center gap-2">
                    <span class="text-gray-700">${problem.reportedBy.name}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-gray-700">${problem.date}</span>
                  </div>
                </div>
                
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 ${severityColor} rounded-full"></div>
                    <span class="text-xs text-gray-600">${problem.severity} severity</span>
                  </div>
                  <span class="text-xs text-gray-600">${problem.agrees} agrees</span>
                </div>
                
                <div class="mt-4 flex gap-2">
                  <button onclick="handleMapViewDetails(${problem.id})" 
                    class="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                    View Details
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

          // Add click handler
          marker.on('popupopen', () => {
            setSelectedProblem(problem);
          });
        });

        setIsMapLoaded(true);
      };

      // Add global function for map popup buttons
      if (typeof window !== 'undefined') {
        window.handleMapViewDetails = (problemId) => {
          const problem = problems.find(p => p.id === problemId);
          setSelectedProblem(problem);
          setViewMode('list');
        };
      }

      initMap();
    }
  }, [viewMode, problems]);

  return (
    <>
      <AdminHeader title="Community Problems" />
      <div className="pt-16">
        <div className="w-full p-8">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{problems.length}</p>
                  <p className="text-sm text-gray-600">Total Reports</p>
                </div>
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">
                    {problems.filter(p => p.status === 'pending').length}
                  </p>
                  <p className="text-sm text-gray-600">Pending Review</p>
                </div>
                <div className="bg-yellow-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">
                    {problems.filter(p => p.status === 'in-progress').length}
                  </p>
                  <p className="text-sm text-gray-600">In Progress</p>
                </div>
                <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">
                    {problems.reduce((total, problem) => total + problem.agrees, 0)}
                  </p>
                  <p className="text-sm text-gray-600">Total Agreements</p>
                </div>
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <ThumbsUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 max-w-2xl">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Community Problems</h1>
                <p className="text-gray-600">Monitor and manage problems reported by community members</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[300px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search problems, locations, or descriptions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                {/* View Toggle */}
                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <List className="w-4 h-4" />
                    List
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'map' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Map className="w-4 h-4" />
                    Map
                  </button>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              {/* Status Filter */}
              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
                <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Sanitation">Sanitation</option>
                  <option value="Public Space">Public Space</option>
                </select>
                <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>High: {problems.filter(p => p.severity === 'High').length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Medium: {problems.filter(p => p.severity === 'Medium').length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Low: {problems.filter(p => p.severity === 'Low').length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          {viewMode === 'list' ? (
            /* List View */
            <div className="space-y-6">
              {filteredProblems.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                  <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No problems found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              ) : (
                filteredProblems.map(problem => {
                  const StatusIcon = getStatusInfo(problem.status).icon;
                  
                  return (
                    <div key={problem.id} className="bg-white rounded-xl border border-gray-200 p-6">
                      {/* Problem Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={problem.reportedBy.avatar}
                            alt={problem.reportedBy.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-gray-900">{problem.reportedBy.name}</h3>
                              {problem.reportedBy.verified && (
                                <CheckCircle className="w-4 h-4 text-blue-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <Calendar className="w-4 h-4" />
                              <span>{problem.date} at {problem.time}</span>
                              <MapPin className="w-4 h-4 ml-2" />
                              <span>{problem.location}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusInfo(problem.status).color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {getStatusInfo(problem.status).label}
                          </span>
                          <div className={`w-3 h-3 ${getSeverityColor(problem.severity)} rounded-full`}></div>
                        </div>
                      </div>

                      {/* Problem Content */}
                      <div className="mb-4">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h2>
                        <p className="text-gray-700 mb-4">{problem.description}</p>
                        
                        {/* Images */}
                        {problem.images && problem.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {problem.images.map((image, index) => (
                              <div key={index} className="relative">
                                <img
                                  src={image}
                                  alt={`Problem evidence ${index + 1}`}
                                  className="w-full h-32 object-cover rounded-lg"
                                />
                                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 rounded px-2 py-1">
                                  <ImageIcon className="w-3 h-3 text-white" />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Stats */}
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <span>👥 {problem.peopleAffected} people affected</span>
                          <span>🏷️ {problem.category}</span>
                          <span>⚠️ {problem.severity} Priority</span>
                        </div>
                      </div>

                      {/* Rejection Reason */}
                      {problem.status === 'rejected' && problem.rejectionReason && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center gap-2 text-red-800 mb-1">
                            <XCircle className="w-4 h-4" />
                            <span className="font-medium">Rejection Reason:</span>
                          </div>
                          <p className="text-red-700 text-sm">{problem.rejectionReason}</p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div className="flex items-center gap-4">
                          {/* Agree Button */}
                          <button
                            onClick={() => handleVote(problem.id, 'agree')}
                            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                          >
                            <ThumbsUp className="w-4 h-4" />
                            <span>Agree ({problem.agrees})</span>
                          </button>

                          {/* Disagree Button */}
                          <button
                            onClick={() => handleVote(problem.id, 'disagree')}
                            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                          >
                            <ThumbsDown className="w-4 h-4" />
                            <span>Disagree ({problem.disagrees})</span>
                          </button>

                          {/* Comment Button */}
                          <button
                            onClick={() => toggleComments(problem.id)}
                            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Comment ({problem.comments.length})</span>
                          </button>
                        </div>

                        {/* Admin Actions */}
                        <div className="flex items-center gap-2">
                          {problem.status === 'pending' && (
                            <>
                              <button
                                onClick={() => openActionModal(problem, 'approved')}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                              >
                                <CheckCircle className="w-4 h-4" />
                                Approve
                              </button>
                              <button
                                onClick={() => openActionModal(problem, 'rejected')}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                              >
                                <XCircle className="w-4 h-4" />
                                Reject
                              </button>
                            </>
                          )}
                          
                          {problem.status === 'approved' && (
                            <button
                              onClick={() => openActionModal(problem, 'in-progress')}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                            >
                              <Wrench className="w-4 h-4" />
                              Start Work
                            </button>
                          )}
                          
                          {problem.status === 'in-progress' && (
                            <button
                              onClick={() => openActionModal(problem, 'completed')}
                              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                            >
                              <CheckSquare className="w-4 h-4" />
                              Mark Complete
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Comments Section */}
                      {expandedComments[problem.id] && (
                        <div className="border-t border-gray-200 mt-4 pt-4">
                          <div className="space-y-3 mb-4">
                            {problem.comments.map(comment => (
                              <div key={comment.id} className="flex items-start gap-3">
                                <img
                                  src={comment.avatar}
                                  alt={comment.user}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium text-gray-900">{comment.user}</span>
                                    <span className="text-xs text-gray-500">{comment.time}</span>
                                  </div>
                                  <p className="text-gray-700">{comment.text}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {/* Add Comment */}
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              placeholder="Add a comment..."
                              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                            <button
                              onClick={() => handleComment(problem.id)}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            /* Map View */
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="h-[600px] relative">
                <div 
                  id="problems-map" 
                  className="w-full h-full"
                />
                
                {/* Loading Overlay */}
                {!isMapLoaded && (
                  <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-600">Loading map...</p>
                    </div>
                  </div>
                )}

                {/* Map Legend */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 min-w-[200px]">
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

                {/* Problem List Sidebar */}
                <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 w-80 max-h-[500px] overflow-y-auto">
                  <h4 className="font-semibold text-gray-900 mb-3">Problems ({filteredProblems.length})</h4>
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
                          <p className="text-xs text-gray-500 mt-1">{problem.location}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(problem.status).color}`}>
                              {getStatusInfo(problem.status).label}
                            </span>
                            <span className="text-xs text-gray-500">👍 {problem.agrees}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Modal */}
      {showActionModal && selectedProblem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {actionType === 'approved' && 'Approve Problem Report'}
              {actionType === 'rejected' && 'Reject Problem Report'}
              {actionType === 'in-progress' && 'Start Work on Problem'}
              {actionType === 'completed' && 'Mark Problem as Completed'}
            </h3>
            
            <p className="text-gray-600 mb-4">
              {actionType === 'approved' && `Are you sure you want to approve "${selectedProblem.title}"?`}
              {actionType === 'rejected' && `Please provide a reason for rejecting "${selectedProblem.title}":`}
              {actionType === 'in-progress' && `Start work on "${selectedProblem.title}"?`}
              {actionType === 'completed' && `Mark "${selectedProblem.title}" as completed?`}
            </p>

            {actionType === 'rejected' && (
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                rows="3"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm mb-4"
              />
            )}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowActionModal(false)}
                className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAdminAction(selectedProblem.id, actionType, rejectionReason)}
                className={`px-4 py-2 text-white rounded-lg transition-colors ${
                  actionType === 'rejected' 
                    ? 'bg-red-600 hover:bg-red-700' 
                    : actionType === 'approved'
                    ? 'bg-green-600 hover:bg-green-700'
                    : actionType === 'in-progress'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
                disabled={actionType === 'rejected' && !rejectionReason.trim()}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leaflet CSS for Map View */}
      {viewMode === 'map' && (
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
          integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
          crossOrigin=""
        />
      )}
    </>
  );
}