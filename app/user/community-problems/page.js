// ============================================
// FILE: app/user/community-problems/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import UserHeader from '@/components/user/user-header';
import { 
  Search, 
  Filter, 
  ThumbsUp, 
  ThumbsDown, 
  MessageCircle, 
  CheckCircle, 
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
  Plus,
  Upload,
  Camera,
  X,
  Users,
  AlertCircle,
  TrendingUp,
  Eye
} from 'lucide-react';

export default function UserCommunityProblemsPage() {
  const [viewMode, setViewMode] = useState('list');
  const [problems, setProblems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showProblemModal, setShowProblemModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [expandedComments, setExpandedComments] = useState({});
  const [userVotes, setUserVotes] = useState({});
  
  // Report form state
  const [reportForm, setReportForm] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    severity: 'Medium',
    images: [],
    peopleAffected: 1
  });

  // Demo images for problems
  const demoImages = {
    roadDamage: [
      'https://images.unsplash.com/photo-1570740325852-1e30c32b14e8?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1542223610057-d10c2daa1b7d?w=400&h=300&fit=crop'
    ],
    waterLeak: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1583316176510-7a83dc5d137d?w=400&h=300&fit=crop'
    ],
    garbage: [
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?w=400&h=300&fit=crop'
    ],
    streetLight: [
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    ]
  };

  // Demo solved images
  const demoSolvedImages = {
    roadRepaired: [
      'https://images.unsplash.com/photo-1570740325852-1e30c32b14e8?w=400&h=300&fit=crop&sat=-50',
      'https://images.unsplash.com/photo-1542223610057-d10c2daa1b7d?w=400&h=300&fit=crop&sat=-50'
    ]
  };

  // Demo avatars
  const demoAvatars = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  ];

  // Current user
  const currentUser = {
    name: 'Rajesh Sharma',
    avatar: demoAvatars[0],
    verified: true
  };

  // Initialize problems with demo data
  useEffect(() => {
    setProblems([
      {
        id: 1,
        title: 'Major Road Damage on Main Street',
        description: 'Large potholes and road surface damage causing traffic congestion and vehicle damage. This has been ongoing for 2 weeks and getting worse with recent rains.',
        location: 'New Road, Kathmandu',
        reportedBy: {
          name: 'Rajesh Sharma',
          avatar: demoAvatars[0],
          verified: true
        },
        date: '2025-11-15',
        time: '14:30',
        images: demoImages.roadDamage,
        solvedImages: demoSolvedImages.roadRepaired,
        category: 'Infrastructure',
        severity: 'High',
        status: 'completed',
        agrees: 24,
        disagrees: 3,
        comments: [
          {
            id: 1,
            user: 'Sita Gurung',
            text: 'I also faced this issue yesterday. My scooter got damaged.',
            time: '2 hours ago',
            avatar: demoAvatars[1]
          },
          {
            id: 2,
            user: 'Admin',
            text: 'This has been assigned to the road maintenance team.',
            time: '1 hour ago',
            avatar: '/images/avatars/admin.jpg'
          }
        ],
        peopleAffected: 150,
        coordinates: { lat: 27.7172, lng: 85.3240 },
        completedDate: '2025-11-20',
        completedBy: 'Road Maintenance Team',
        completionNotes: 'Road completely resurfaced and potholes filled. Quality check passed.'
      },
      {
        id: 2,
        title: 'Water Pipeline Leak in Residential Area',
        description: 'Constant water leakage from main pipeline causing water wastage and road damage. Residents are facing water shortage due to this issue.',
        location: 'Baneshwor, Kathmandu',
        reportedBy: {
          name: 'Anita Karki',
          avatar: demoAvatars[1],
          verified: true
        },
        date: '2025-11-18',
        time: '09:15',
        images: demoImages.waterLeak,
        solvedImages: [],
        category: 'Water Supply',
        severity: 'High',
        status: 'in-progress',
        agrees: 18,
        disagrees: 1,
        comments: [
          {
            id: 1,
            user: 'Bikram Thapa',
            text: 'Our area has been without proper water supply for 3 days now.',
            time: '5 hours ago',
            avatar: demoAvatars[2]
          }
        ],
        peopleAffected: 200,
        coordinates: { lat: 27.6870, lng: 85.3340 },
        completedDate: '',
        completedBy: ''
      },
      {
        id: 3,
        title: 'Garbage Accumulation in Public Park',
        description: 'Large amount of garbage accumulated in the children play area. This is creating health hazards and bad smell in the neighborhood.',
        location: 'Ratna Park, Kathmandu',
        reportedBy: {
          name: 'Mohan Gurung',
          avatar: demoAvatars[2],
          verified: false
        },
        date: '2025-11-19',
        time: '16:45',
        images: demoImages.garbage,
        solvedImages: [],
        category: 'Sanitation',
        severity: 'Medium',
        status: 'pending',
        agrees: 32,
        disagrees: 2,
        comments: [],
        peopleAffected: 80,
        coordinates: { lat: 27.7040, lng: 85.3150 },
        completedDate: '',
        completedBy: ''
      },
      {
        id: 4,
        title: 'Non-functional Street Lights',
        description: 'Multiple street lights not working on the main road, creating safety issues during night time. This area becomes completely dark after 7 PM.',
        location: 'Koteshwor, Kathmandu',
        reportedBy: {
          name: 'Sunita Maharjan',
          avatar: demoAvatars[3],
          verified: true
        },
        date: '2025-11-20',
        time: '20:30',
        images: demoImages.streetLight,
        solvedImages: [],
        category: 'Electricity',
        severity: 'Medium',
        status: 'pending',
        agrees: 15,
        disagrees: 0,
        comments: [
          {
            id: 1,
            user: 'Ramesh K.C.',
            text: 'I walk through this area every night. It\'s very dangerous.',
            time: '3 hours ago',
            avatar: demoAvatars[0]
          }
        ],
        peopleAffected: 120,
        coordinates: { lat: 27.6780, lng: 85.3450 },
        completedDate: '',
        completedBy: ''
      }
    ]);
  }, []);

  // Filter problems
  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         problem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         problem.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || problem.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || problem.category === filterCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Stats calculation
  const stats = {
    total: problems.length,
    pending: problems.filter(p => p.status === 'pending').length,
    inProgress: problems.filter(p => p.status === 'in-progress').length,
    completed: problems.filter(p => p.status === 'completed').length,
    userReports: problems.filter(p => p.reportedBy.name === currentUser.name).length
  };

  // Handle agree/disagree
  const handleVote = (problemId, type) => {
    // Check if user already voted
    if (userVotes[problemId]) {
      if (userVotes[problemId] === type) {
        // Remove vote if clicking same button
        setUserVotes(prev => {
          const newVotes = { ...prev };
          delete newVotes[problemId];
          return newVotes;
        });
        
        setProblems(problems.map(problem => {
          if (problem.id === problemId) {
            return { 
              ...problem, 
              [type === 'agree' ? 'agrees' : 'disagrees']: problem[type === 'agree' ? 'agrees' : 'disagrees'] - 1 
            };
          }
          return problem;
        }));
        return;
      } else {
        // Switch vote
        const previousType = userVotes[problemId];
        setProblems(problems.map(problem => {
          if (problem.id === problemId) {
            return { 
              ...problem, 
              [previousType === 'agree' ? 'agrees' : 'disagrees']: problem[previousType === 'agree' ? 'agrees' : 'disagrees'] - 1,
              [type === 'agree' ? 'agrees' : 'disagrees']: problem[type === 'agree' ? 'agrees' : 'disagrees'] + 1
            };
          }
          return problem;
        }));
      }
    } else {
      // New vote
      setProblems(problems.map(problem => {
        if (problem.id === problemId) {
          return { ...problem, [type === 'agree' ? 'agrees' : 'disagrees']: problem[type === 'agree' ? 'agrees' : 'disagrees'] + 1 };
        }
        return problem;
      }));
    }
    
    setUserVotes(prev => ({
      ...prev,
      [problemId]: type
    }));
  };

  // Handle comment
  const handleComment = (problemId) => {
    if (!newComment.trim()) return;
    
    setProblems(problems.map(problem => {
      if (problem.id === problemId) {
        const newCommentObj = {
          id: problem.comments.length + 1,
          user: currentUser.name,
          text: newComment,
          time: 'Just now',
          avatar: currentUser.avatar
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

  // Handle image upload for report
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImagePreviews = files.map(file => URL.createObjectURL(file));
    setReportForm({
      ...reportForm,
      images: [...reportForm.images, ...newImagePreviews]
    });
  };

  // Remove image from report
  const removeImage = (index) => {
    setReportForm({
      ...reportForm,
      images: reportForm.images.filter((_, i) => i !== index)
    });
  };

  // Handle report submission
  const handleReportSubmit = (e) => {
    e.preventDefault();
    
    const newProblem = {
      id: problems.length + 1,
      title: reportForm.title,
      description: reportForm.description,
      location: reportForm.location,
      reportedBy: currentUser,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      images: reportForm.images,
      solvedImages: [],
      category: reportForm.category,
      severity: reportForm.severity,
      status: 'pending',
      agrees: 0,
      disagrees: 0,
      comments: [],
      peopleAffected: reportForm.peopleAffected,
      coordinates: { lat: 27.7172, lng: 85.3240 }, // Default coordinates
      completedDate: '',
      completedBy: ''
    };

    setProblems([newProblem, ...problems]);
    setShowReportModal(false);
    
    // Reset form
    setReportForm({
      title: '',
      description: '',
      location: '',
      category: '',
      severity: 'Medium',
      images: [],
      peopleAffected: 1
    });
  };

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch(status) {
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Pending Review' };
      case 'in-progress':
        return { color: 'bg-purple-100 text-purple-800', icon: Wrench, label: 'In Progress' };
      case 'completed':
        return { color: 'bg-green-100 text-green-800', icon: CheckSquare, label: 'Completed' };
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

  // Check if user is the reporter
  const isUserReporter = (problem) => {
    return problem.reportedBy.name === currentUser.name;
  };

  return (
    <>
      <UserHeader title="Community Problems" />
      <div className="pt-16">
        <div className="w-full p-8">
          
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Community Problems</h1>
              <p className="text-gray-600">Report and track local issues in your community</p>
            </div>
            <button
              onClick={() => setShowReportModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4 lg:mt-0"
            >
              <Plus className="w-5 h-5" />
              Report a Problem
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.total}</p>
                  <p className="text-sm text-gray-600">Total Reports</p>
                </div>
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.pending}</p>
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
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.inProgress}</p>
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
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.userReports}</p>
                  <p className="text-sm text-gray-600">My Reports</p>
                </div>
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <List className="w-4 h-4" />
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      viewMode === 'map' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Map className="w-4 h-4" />
                    Map View
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[300px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search problems..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                {/* Status Filter */}
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer min-w-[150px]"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="appearance-none px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer min-w-[150px]"
                  >
                    <option value="all">All Categories</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Water Supply">Water Supply</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Electricity">Electricity</option>
                    <option value="Drainage">Drainage</option>
                  </select>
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
                  <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Report First Problem
                  </button>
                </div>
              ) : (
                filteredProblems.map(problem => {
                  const StatusIcon = getStatusInfo(problem.status).icon;
                  const userVote = userVotes[problem.id];
                  
                  return (
                    <div key={problem.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                      {/* Problem Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={problem.reportedBy.avatar}
                            alt={problem.reportedBy.name}
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-gray-900">{problem.reportedBy.name}</h4>
                              {problem.reportedBy.verified && (
                                <CheckCircle className="w-4 h-4 text-blue-500" />
                              )}
                              {isUserReporter(problem) && (
                                <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                  Your Report
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <Calendar className="w-4 h-4" />
                              <span>{problem.date} at {problem.time}</span>
                              <MapPin className="w-4 h-4" />
                              <span>{problem.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(problem.status).color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {getStatusInfo(problem.status).label}
                          </span>
                          <span className={`w-3 h-3 rounded-full ${getSeverityColor(problem.severity)}`}></span>
                        </div>
                      </div>

                      {/* Problem Content */}
                      <div className="mb-4">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h2>
                        <p className="text-gray-700 mb-4">{problem.description}</p>
                        
                        {/* Original Problem Images */}
                        {problem.images && problem.images.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">Problem Photos</h4>
                            <div className="grid grid-cols-2 gap-2">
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
                          </div>
                        )}
                        
                        {/* Solved Images - Show only if problem is completed */}
                        {problem.status === 'completed' && problem.solvedImages && problem.solvedImages.length > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckSquare className="w-4 h-4 text-green-600" />
                              <h4 className="text-sm font-medium text-green-700">Solved - After Photos</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              {problem.solvedImages.map((image, index) => (
                                <div key={index} className="relative">
                                  <img
                                    src={image}
                                    alt={`Solved ${index + 1}`}
                                    className="w-full h-32 object-cover rounded-lg border-2 border-green-200"
                                  />
                                  <div className="absolute bottom-2 right-2 bg-green-600 rounded px-2 py-1">
                                    <CheckSquare className="w-3 h-3 text-white" />
                                  </div>
                                </div>
                              ))}
                            </div>
                            {problem.completedDate && (
                              <p className="text-xs text-gray-500 mt-2">
                                Completed on {problem.completedDate} by {problem.completedBy}
                              </p>
                            )}
                          </div>
                        )}
                        
                        {/* Stats */}
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <span>👥 {problem.peopleAffected} people affected</span>
                          <span>🏷️ {problem.category}</span>
                          <span>⚠️ {problem.severity} Priority</span>
                        </div>
                      </div>

                      {/* Completion Details - Show only if problem is completed */}
                      {problem.status === 'completed' && problem.completionNotes && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center gap-2 text-green-800 mb-1">
                            <CheckSquare className="w-4 h-4" />
                            <span className="font-medium">Completion Notes:</span>
                          </div>
                          <p className="text-green-700 text-sm">{problem.completionNotes}</p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => handleVote(problem.id, 'agree')}
                            className={`flex items-center gap-1 transition-colors ${
                              userVote === 'agree' 
                                ? 'text-green-600' 
                                : 'text-gray-600 hover:text-green-600'
                            }`}
                          >
                            <ThumbsUp className="w-4 h-4" />
                            <span>Agree ({problem.agrees})</span>
                          </button>
                          <button
                            onClick={() => handleVote(problem.id, 'disagree')}
                            className={`flex items-center gap-1 transition-colors ${
                              userVote === 'disagree' 
                                ? 'text-red-600' 
                                : 'text-gray-600 hover:text-red-600'
                            }`}
                          >
                            <ThumbsDown className="w-4 h-4" />
                            <span>Disagree ({problem.disagrees})</span>
                          </button>
                          <button
                            onClick={() => toggleComments(problem.id)}
                            className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Comments ({problem.comments.length})</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedProblem(problem);
                              setShowProblemModal(true);
                            }}
                            className="flex items-center gap-1 text-gray-600 hover:text-purple-600 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Details</span>
                          </button>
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
                                  className="w-8 h-8 rounded-full"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-gray-900">{comment.user}</span>
                                    <span className="text-xs text-gray-500">{comment.time}</span>
                                  </div>
                                  <p className="text-gray-700 text-sm mt-1">{comment.text}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              placeholder="Add a comment..."
                              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                              onKeyPress={(e) => e.key === 'Enter' && handleComment(problem.id)}
                            />
                            <button
                              onClick={() => handleComment(problem.id)}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
            /* Map View Placeholder */
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="h-96 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Map View</h3>
                  <p className="text-gray-600">Interactive map showing problem locations in your area</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Problem Details Modal */}
      {showProblemModal && selectedProblem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedProblem.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{selectedProblem.location}</p>
                </div>
                <button
                  onClick={() => setShowProblemModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Problem Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reported By</label>
                    <div className="flex items-center gap-2 text-gray-900">
                      <img
                        src={selectedProblem.reportedBy.avatar}
                        alt={selectedProblem.reportedBy.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <span>{selectedProblem.reportedBy.name}</span>
                      {selectedProblem.reportedBy.verified && (
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                      )}
                      {isUserReporter(selectedProblem) && (
                        <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          Your Report
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <div className="text-gray-900">{selectedProblem.category}</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(selectedProblem.status).color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {getStatusInfo(selectedProblem.status).label}
                      </span>
                      <span className={`w-3 h-3 rounded-full ${getSeverityColor(selectedProblem.severity)}`}></span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">People Affected</label>
                    <div className="text-gray-900">{selectedProblem.peopleAffected} people</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedProblem.description}</p>
              </div>

              {/* Images */}
              {selectedProblem.images && selectedProblem.images.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Problem Photos</label>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProblem.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Problem evidence ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Solved Images */}
              {selectedProblem.status === 'completed' && selectedProblem.solvedImages && selectedProblem.solvedImages.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckSquare className="w-4 h-4 text-green-600" />
                    <label className="block text-sm font-medium text-green-700">Solved - After Photos</label>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProblem.solvedImages.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Solved ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg border-2 border-green-200"
                      />
                    ))}
                  </div>
                  {selectedProblem.completedDate && (
                    <p className="text-xs text-gray-500 mt-2">
                      Completed on {selectedProblem.completedDate} by {selectedProblem.completedBy}
                    </p>
                  )}
                </div>
              )}

              {/* Completion Notes */}
              {selectedProblem.status === 'completed' && selectedProblem.completionNotes && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-green-800 mb-1">
                    <CheckSquare className="w-4 h-4" />
                    <span className="font-medium">Completion Notes:</span>
                  </div>
                  <p className="text-green-700 text-sm">{selectedProblem.completionNotes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Report Problem Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">Report a Community Problem</h3>
              <p className="text-gray-600 text-sm mt-1">Help improve your community by reporting issues</p>
            </div>

            <form onSubmit={handleReportSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem Title *
                  </label>
                  <input
                    type="text"
                    value={reportForm.title}
                    onChange={(e) => setReportForm({...reportForm, title: e.target.value})}
                    placeholder="Brief description of the problem..."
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
                    value={reportForm.description}
                    onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                    rows="4"
                    placeholder="Provide detailed information about the problem..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    required
                  />
                </div>

                {/* Location and Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      value={reportForm.location}
                      onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                      placeholder="Where is the problem located?"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      value={reportForm.category}
                      onChange={(e) => setReportForm({...reportForm, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Water Supply">Water Supply</option>
                      <option value="Sanitation">Sanitation</option>
                      <option value="Electricity">Electricity</option>
                      <option value="Drainage">Drainage</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Severity and People Affected */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Severity Level
                    </label>
                    <select
                      value={reportForm.severity}
                      onChange={(e) => setReportForm({...reportForm, severity: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      People Affected
                    </label>
                    <input
                      type="number"
                      value={reportForm.peopleAffected}
                      onChange={(e) => setReportForm({...reportForm, peopleAffected: parseInt(e.target.value) || 1})}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Photos (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Upload photos to help describe the problem
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="problem-images"
                    />
                    <label
                      htmlFor="problem-images"
                      className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm cursor-pointer"
                    >
                      Choose Photos
                    </label>
                    <p className="text-xs text-gray-500 mt-2">
                      Maximum file size: 5MB. Supported formats: JPG, PNG
                    </p>
                  </div>

                  {/* Image Previews */}
                  {reportForm.images.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Photos ({reportForm.images.length})</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {reportForm.images.map((image, index) => (
                          <div key={index} className="relative">
                            <img
                              src={image}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg border border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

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
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}