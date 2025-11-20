// ============================================
// FILE: app/admin/tenders/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { 
  Search, 
  Filter, 
  Plus,
  FileText,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Award,
  Gavel,
  DollarSign,
  MapPin,
  Building,
  UserCheck,
  BarChart3,
  Edit,
  Trash2,
  Send,
  MessageCircle,
  Star,
  Shield
} from 'lucide-react';

export default function TendersPage() {
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'active', 'completed', 'drafts'
  const [tenders, setTenders] = useState([]);
  const [bids, setBids] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTender, setSelectedTender] = useState(null);
  const [selectedBid, setSelectedBid] = useState(null);
  const [showTenderModal, setShowTenderModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [showBidActionModal, setShowBidActionModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [actionType, setActionType] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  // New tender form state
  const [newTender, setNewTender] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    location: '',
    deadline: '',
    documents: [],
    requirements: '',
    evaluationCriteria: ''
  });

  // Sample tenders data
  const sampleTenders = [
    {
      id: 1,
      title: 'Road Construction - Ring Road Expansion',
      description: 'Construction and expansion of 5km ring road section including drainage system and street lighting.',
      category: 'Infrastructure',
      budget: 'NPR 25,000,000',
      estimatedBudget: 25000000,
      location: 'Kathmandu Valley',
      status: 'active',
      createdDate: '2025-11-15',
      deadline: '2025-12-15',
      documents: ['/documents/road-construction.pdf'],
      requirements: 'Civil engineering license, 5+ years experience, heavy equipment ownership',
      evaluationCriteria: 'Technical proposal (40%), Price (35%), Experience (25%)',
      bidsCount: 8,
      views: 124,
      createdBy: 'Admin User',
      awardedTo: null,
      isDraft: false
    },
    {
      id: 2,
      title: 'School Building Construction',
      description: 'Construction of 3-story school building with 12 classrooms, library, and administrative blocks.',
      category: 'Construction',
      budget: 'NPR 18,000,000',
      estimatedBudget: 18000000,
      location: 'Lalitpur',
      status: 'active',
      createdDate: '2025-11-10',
      deadline: '2025-12-05',
      documents: ['/documents/school-construction.pdf'],
      requirements: 'Building construction license, 3+ years experience, quality certification',
      evaluationCriteria: 'Technical capability (45%), Price (30%), Timeline (25%)',
      bidsCount: 12,
      views: 89,
      createdBy: 'Admin User',
      awardedTo: null,
      isDraft: false
    },
    {
      id: 3,
      title: 'Water Supply System Maintenance',
      description: 'Annual maintenance and repair of municipal water supply system across 5 wards.',
      category: 'Utilities',
      budget: 'NPR 8,000,000',
      estimatedBudget: 8000000,
      location: 'Bhaktapur',
      status: 'completed',
      createdDate: '2025-10-20',
      deadline: '2025-11-10',
      documents: ['/documents/water-maintenance.pdf'],
      requirements: 'Plumbing license, 2+ years experience, emergency response team',
      evaluationCriteria: 'Experience (40%), Price (35%), Response time (25%)',
      bidsCount: 6,
      views: 67,
      createdBy: 'Admin User',
      awardedTo: 'Nepal Construction Co.',
      awardAmount: 'NPR 7,500,000',
      isDraft: false
    },
    {
      id: 4,
      title: 'Public Park Development',
      description: 'Development of community park with walking trails, playground, and green spaces.',
      category: 'Public Works',
      budget: 'NPR 12,000,000',
      estimatedBudget: 12000000,
      location: 'Kirtipur',
      status: 'draft',
      createdDate: '2025-11-18',
      deadline: '2025-12-20',
      documents: [],
      requirements: 'Landscape architecture experience, horticulture knowledge',
      evaluationCriteria: 'Design proposal (50%), Price (30%), Maintenance plan (20%)',
      bidsCount: 0,
      views: 0,
      createdBy: 'Admin User',
      awardedTo: null,
      isDraft: true
    },
    {
      id: 5,
      title: 'Bridge Construction Over River',
      description: 'Design and construction of 50-meter bridge connecting two rural communities.',
      category: 'Infrastructure',
      budget: 'NPR 35,000,000',
      estimatedBudget: 35000000,
      location: 'Nuwakot',
      status: 'active',
      createdDate: '2025-11-12',
      deadline: '2025-12-25',
      documents: ['/documents/bridge-construction.pdf'],
      requirements: 'Structural engineering license, bridge construction experience, safety certification',
      evaluationCriteria: 'Technical design (45%), Price (30%), Safety record (25%)',
      bidsCount: 5,
      views: 156,
      createdBy: 'Admin User',
      awardedTo: null,
      isDraft: false
    }
  ];

  // Sample bids data
  const sampleBids = [
    {
      id: 1,
      tenderId: 1,
      companyName: 'Himalayan Construction Ltd.',
      bidAmount: 'NPR 23,500,000',
      actualAmount: 23500000,
      submittedDate: '2025-11-20',
      status: 'pending',
      documents: ['/bids/himalayan-proposal.pdf'],
      technicalScore: 85,
      financialScore: 90,
      experience: '8 years',
      contactPerson: 'Rajesh Thapa',
      contactEmail: 'rajesh@himalayanconstruction.com',
      contactPhone: '+977 9841234567',
      comments: 'We have extensive experience in road construction projects.',
      rating: 4.5
    },
    {
      id: 2,
      tenderId: 1,
      companyName: 'Nepal Builders Corporation',
      bidAmount: 'NPR 24,800,000',
      actualAmount: 24800000,
      submittedDate: '2025-11-18',
      status: 'approved',
      documents: ['/bids/nepal-builders-proposal.pdf'],
      technicalScore: 92,
      financialScore: 88,
      experience: '12 years',
      contactPerson: 'Sita Sharma',
      contactEmail: 'sita@nepalbuilders.com',
      contactPhone: '+977 9851234567',
      comments: 'Our team includes certified civil engineers with road construction expertise.',
      rating: 4.8
    },
    {
      id: 3,
      tenderId: 1,
      companyName: 'City Development Co.',
      bidAmount: 'NPR 22,000,000',
      actualAmount: 22000000,
      submittedDate: '2025-11-22',
      status: 'rejected',
      documents: ['/bids/city-development-proposal.pdf'],
      technicalScore: 78,
      financialScore: 95,
      experience: '4 years',
      contactPerson: 'Mohan Gurung',
      contactEmail: 'mohan@citydev.com',
      contactPhone: '+977 9861234567',
      comments: 'We offer competitive pricing with quality assurance.',
      rejectionReason: 'Insufficient technical experience for this scale of project',
      rating: 3.9
    },
    {
      id: 4,
      tenderId: 2,
      companyName: 'Education Infrastructure Ltd.',
      bidAmount: 'NPR 17,200,000',
      actualAmount: 17200000,
      submittedDate: '2025-11-15',
      status: 'pending',
      documents: ['/bids/education-infra-proposal.pdf'],
      technicalScore: 88,
      financialScore: 92,
      experience: '6 years',
      contactPerson: 'Anita Karki',
      contactEmail: 'anita@eduinfra.com',
      contactPhone: '+977 9871234567',
      comments: 'Specialized in educational infrastructure development.',
      rating: 4.3
    },
    {
      id: 5,
      tenderId: 3,
      companyName: 'Nepal Construction Co.',
      bidAmount: 'NPR 7,500,000',
      actualAmount: 7500000,
      submittedDate: '2025-11-05',
      status: 'approved',
      documents: ['/bids/nepal-construction-proposal.pdf'],
      technicalScore: 90,
      financialScore: 85,
      experience: '10 years',
      contactPerson: 'Hari Pandey',
      contactEmail: 'hari@nepalconstruction.com',
      contactPhone: '+977 9801234567',
      comments: 'Proven track record in water system maintenance.',
      rating: 4.7
    }
  ];

  // Initialize data
  useEffect(() => {
    setTenders(sampleTenders);
    setBids(sampleBids);
  }, []);

  // Filter tenders
  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tender.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tender.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || tender.category === filterCategory;
    
    // Tab filtering
    let matchesTab = true;
    switch(activeTab) {
      case 'active':
        matchesTab = tender.status === 'active' && !tender.isDraft;
        break;
      case 'completed':
        matchesTab = tender.status === 'completed';
        break;
      case 'drafts':
        matchesTab = tender.isDraft;
        break;
      default:
        matchesTab = !tender.isDraft;
    }
    
    return matchesSearch && matchesCategory && matchesTab;
  });

  // Filter bids by tender
  const getBidsForTender = (tenderId) => {
    return bids.filter(bid => bid.tenderId === tenderId);
  };

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch(status) {
      case 'active':
        return { color: 'bg-green-100 text-green-800', icon: Clock, label: 'Active' };
      case 'completed':
        return { color: 'bg-blue-100 text-blue-800', icon: CheckCircle, label: 'Completed' };
      case 'draft':
        return { color: 'bg-gray-100 text-gray-800', icon: FileText, label: 'Draft' };
      default:
        return { color: 'bg-gray-100 text-gray-800', icon: FileText, label: 'Unknown' };
    }
  };

  // Get bid status color
  const getBidStatusInfo = (status) => {
    switch(status) {
      case 'approved':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Approved' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rejected' };
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Under Review' };
      default:
        return { color: 'bg-gray-100 text-gray-800', icon: Clock, label: 'Unknown' };
    }
  };

  // Handle new tender submission
  const handleSubmitTender = (e) => {
    e.preventDefault();
    const newTenderObj = {
      id: tenders.length + 1,
      ...newTender,
      status: newTender.deadline ? 'active' : 'draft',
      createdDate: new Date().toISOString().split('T')[0],
      bidsCount: 0,
      views: 0,
      createdBy: 'Admin User',
      awardedTo: null,
      isDraft: !newTender.deadline,
      estimatedBudget: parseInt(newTender.budget.replace(/\D/g, '')) || 0
    };

    setTenders([newTenderObj, ...tenders]);
    setShowTenderModal(false);
    setNewTender({
      title: '',
      description: '',
      category: '',
      budget: '',
      location: '',
      deadline: '',
      documents: [],
      requirements: '',
      evaluationCriteria: ''
    });
  };

  // Handle bid action (approve/reject)
  const handleBidAction = (bidId, action, reason = '') => {
    setBids(bids.map(bid => {
      if (bid.id === bidId) {
        return { 
          ...bid, 
          status: action,
          ...(action === 'rejected' && { rejectionReason: reason })
        };
      }
      return bid;
    }));
    
    setShowBidActionModal(false);
    setRejectionReason('');
  };

  // Handle tender award
  const handleAwardTender = (tenderId, bidId) => {
    const bid = bids.find(b => b.id === bidId);
    setTenders(tenders.map(tender => {
      if (tender.id === tenderId) {
        return {
          ...tender,
          status: 'completed',
          awardedTo: bid.companyName,
          awardAmount: bid.bidAmount
        };
      }
      return tender;
    }));
    setShowResultsModal(false);
  };

  // Calculate days remaining
  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Stats calculation
  const stats = {
    totalTenders: tenders.filter(t => !t.isDraft).length,
    activeTenders: tenders.filter(t => t.status === 'active').length,
    totalBids: bids.length,
    approvedBids: bids.filter(b => b.status === 'approved').length,
    pendingBids: bids.filter(b => b.status === 'pending').length,
    totalBudget: tenders.reduce((sum, tender) => sum + tender.estimatedBudget, 0)
  };

  return (
    <>
      <AdminHeader title="Tender Management" />
      <div className="pt-16">
        <div className="w-full p-8">
          
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Tender Management</h1>
              <p className="text-gray-600">Create, manage, and evaluate tenders and bids</p>
            </div>
            <button
              onClick={() => setShowTenderModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4 lg:mt-0"
            >
              <Plus className="w-5 h-5" />
              Create New Tender
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalTenders}</p>
                  <p className="text-sm text-gray-600">Total Tenders</p>
                </div>
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.activeTenders}</p>
                  <p className="text-sm text-gray-600">Active Tenders</p>
                </div>
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalBids}</p>
                  <p className="text-sm text-gray-600">Total Bids</p>
                </div>
                <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">
                    NPR {stats.totalBudget.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Total Budget</p>
                </div>
                
              </div>
            </div>
          </div>

          {/* Tabs and Controls */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {['all', 'active', 'completed', 'drafts'].map((tab) => (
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

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[300px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search tenders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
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
                    <option value="Construction">Construction</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Public Works">Public Works</option>
                  </select>
                  <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Tenders Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            {filteredTenders.length === 0 ? (
              <div className="col-span-full bg-white rounded-xl border border-gray-200 p-12 text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tenders found</h3>
                <p className="text-gray-600 mb-4">
                  {tenders.length === 0 
                    ? "You haven't created any tenders yet." 
                    : "Try adjusting your search or filters"}
                </p>
                {tenders.length === 0 && (
                  <button
                    onClick={() => setShowTenderModal(true)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Your First Tender
                  </button>
                )}
              </div>
            ) : (
              filteredTenders.map(tender => {
                const StatusIcon = getStatusInfo(tender.status).icon;
                const tenderBids = getBidsForTender(tender.id);
                const daysRemaining = getDaysRemaining(tender.deadline);
                
                return (
                  <div key={tender.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    {/* Tender Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(tender.status).color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {getStatusInfo(tender.status).label}
                          </span>
                          {tender.isDraft && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                              Draft
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">{tender.title}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2">{tender.description}</p>
                      </div>
                    </div>

                    {/* Tender Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{tender.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-medium">{tender.budget}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Deadline: {tender.deadline}</span>
                        {daysRemaining > 0 && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            daysRemaining <= 7 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {daysRemaining} days left
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{tender.bidsCount} bids submitted</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => setSelectedTender(tender)}
                        className="flex items-center gap-1 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                      
                      {tenderBids.length > 0 && (
                        <button
                          onClick={() => {
                            setSelectedTender(tender);
                            setShowBidModal(true);
                          }}
                          className="flex items-center gap-1 px-3 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors text-sm"
                        >
                          <Users className="w-4 h-4" />
                          View Bids ({tenderBids.length})
                        </button>
                      )}
                      
                      {tender.status === 'active' && tenderBids.length > 0 && (
                        <button
                          onClick={() => {
                            setSelectedTender(tender);
                            setShowResultsModal(true);
                          }}
                          className="flex items-center gap-1 px-3 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors text-sm"
                        >
                          <Award className="w-4 h-4" />
                          Award Tender
                        </button>
                      )}
                      
                      {tender.isDraft && (
                        <button className="flex items-center gap-1 px-3 py-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors text-sm">
                          <Edit className="w-4 h-4" />
                          Edit Draft
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Recent Bids Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Recent Bids</h2>
                <p className="text-gray-600">Latest bids submitted by contractors</p>
              </div>
              <button
                onClick={() => setActiveTab('all')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View All Bids
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Bid ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Company</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tender</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Bid Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Submitted</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {bids.slice(0, 5).map(bid => {
                    const tender = tenders.find(t => t.id === bid.tenderId);
                    const BidStatusIcon = getBidStatusInfo(bid.status).icon;
                    
                    return (
                      <tr key={bid.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">#{bid.id}</td>
                        <td className="px-4 py-3">
                          <div className="text-sm font-medium text-gray-900">{bid.companyName}</div>
                          <div className="text-xs text-gray-500">{bid.contactPerson}</div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {tender?.title || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {bid.bidAmount}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {bid.submittedDate}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getBidStatusInfo(bid.status).color}`}>
                            <BidStatusIcon className="w-3 h-3" />
                            {getBidStatusInfo(bid.status).label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedBid(bid)}
                              className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                            {bid.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => {
                                    setSelectedBid(bid);
                                    setActionType('approved');
                                    setShowBidActionModal(true);
                                  }}
                                  className="flex items-center gap-1 px-2 py-1 text-green-600 hover:bg-green-50 rounded transition-colors text-sm"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                  Approve
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedBid(bid);
                                    setActionType('rejected');
                                    setShowBidActionModal(true);
                                  }}
                                  className="flex items-center gap-1 px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors text-sm"
                                >
                                  <XCircle className="w-4 h-4" />
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Create/Edit Tender Modal */}
      {showTenderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">Create New Tender</h3>
              <p className="text-gray-600 text-sm mt-1">Fill in the details to create a new tender</p>
            </div>

            <form onSubmit={handleSubmitTender} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tender Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tender Title *
                  </label>
                  <input
                    type="text"
                    value={newTender.title}
                    onChange={(e) => setNewTender({ ...newTender, title: e.target.value })}
                    placeholder="Enter tender title..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  />
                </div>

                {/* Category and Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={newTender.category}
                    onChange={(e) => setNewTender({ ...newTender, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Construction">Construction</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Public Works">Public Works</option>
                    <option value="Services">Services</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Budget *
                  </label>
                  <input
                    type="text"
                    value={newTender.budget}
                    onChange={(e) => setNewTender({ ...newTender, budget: e.target.value })}
                    placeholder="e.g., NPR 10,000,000"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  />
                </div>

                {/* Location and Deadline */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={newTender.location}
                    onChange={(e) => setNewTender({ ...newTender, location: e.target.value })}
                    placeholder="Project location..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Submission Deadline *
                  </label>
                  <input
                    type="date"
                    value={newTender.deadline}
                    onChange={(e) => setNewTender({ ...newTender, deadline: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={newTender.description}
                    onChange={(e) => setNewTender({ ...newTender, description: e.target.value })}
                    rows={3}
                    placeholder="Detailed description of the tender..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    required
                  />
                </div>

                {/* Requirements */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Requirements *
                  </label>
                  <textarea
                    value={newTender.requirements}
                    onChange={(e) => setNewTender({ ...newTender, requirements: e.target.value })}
                    rows={2}
                    placeholder="Contractor requirements and qualifications..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    required
                  />
                </div>

                {/* Evaluation Criteria */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Evaluation Criteria *
                  </label>
                  <textarea
                    value={newTender.evaluationCriteria}
                    onChange={(e) => setNewTender({ ...newTender, evaluationCriteria: e.target.value })}
                    rows={2}
                    placeholder="How bids will be evaluated (technical, financial, etc.)..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    required
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowTenderModal(false)}
                  className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Create Tender
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bid Action Modal */}
      {showBidActionModal && selectedBid && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {actionType === 'approved' ? 'Approve Bid' : 'Reject Bid'}
            </h3>
            
            <p className="text-gray-600 mb-4">
              {actionType === 'approved' 
                ? `Are you sure you want to approve the bid from ${selectedBid.companyName}?` 
                : `Please provide a reason for rejecting the bid from ${selectedBid.companyName}:`}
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
                onClick={() => setShowBidActionModal(false)}
                className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleBidAction(selectedBid.id, actionType, rejectionReason)}
                className={`px-4 py-2 text-white rounded-lg transition-colors ${
                  actionType === 'approved' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
                disabled={actionType === 'rejected' && !rejectionReason.trim()}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tender Award Modal */}
      {showResultsModal && selectedTender && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">Award Tender</h3>
              <p className="text-gray-600 text-sm mt-1">Select the winning bid for {selectedTender.title}</p>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {getBidsForTender(selectedTender.id)
                  .filter(bid => bid.status === 'approved')
                  .sort((a, b) => a.actualAmount - b.actualAmount)
                  .map((bid, index) => (
                    <div key={bid.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium ${
                            index === 0 ? 'bg-green-500' : 'bg-gray-400'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{bid.companyName}</h4>
                            <p className="text-sm text-gray-600">Technical: {bid.technicalScore} | Financial: {bid.financialScore}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900">{bid.bidAmount}</p>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{bid.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
                        <span>Experience: {bid.experience}</span>
                        <span>Contact: {bid.contactPerson}</span>
                      </div>
                      
                      <button
                        onClick={() => handleAwardTender(selectedTender.id, bid.id)}
                        className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        <Award className="w-4 h-4" />
                        Award This Bid
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowResultsModal(false)}
                className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}