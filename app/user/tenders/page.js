// ============================================
// FILE: app/user/tenders/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import UserHeader from '@/components/user/user-header';
import { 
  Search, Filter, FileText, Calendar, Clock, MapPin, DollarSign, 
  Building, Eye, Download, Send, CheckCircle, XCircle, Star, 
  Award, Users, BarChart3, Shield, Upload, FileCheck, User, 
  Mail, Phone, Briefcase, AlertCircle, Plus
} from 'lucide-react';

export default function UserTendersPage() {
  // ================= STATE MANAGEMENT =================
  const [activeTab, setActiveTab] = useState('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  
  // Modals
  const [selectedTender, setSelectedTender] = useState(null);
  const [showTenderModal, setShowTenderModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Mock User Profile & Vault (Simulating backend data)
  const [userProfile] = useState({
    companyName: 'Himalayan Construction Ltd.',
    regNumber: 'HC-98765',
    contactPerson: 'Rajesh Thapa',
    email: 'rajesh@himalayanconstruction.com',
    phone: '+977 9841234567',
    panVat: '123456789',
    // These are documents "stored" in the company profile
    savedDocuments: [
      { id: 'd1', name: 'Company_Registration_2080.pdf', type: 'Registration' },
      { id: 'd2', name: 'Tax_Clearance_2081.pdf', type: 'Tax' },
      { id: 'd3', name: 'Class_A_Contractor_License.pdf', type: 'License' },
      { id: 'd4', name: 'Audit_Report_2080.pdf', type: 'Financial' }
    ]
  });

  // Bid Form State
  const [bidApplication, setBidApplication] = useState({
    tenderId: '',
    bidAmount: '',
    technicalProposal: '',
    companyExperience: '',
    projectTimeline: '',
    qualifications: '',
    selectedVaultDocs: [], // IDs of selected saved documents
    newDocuments: [], // Newly uploaded files
    additionalComments: ''
  });

  // Mock Data: Tenders
  const [tenders, setTenders] = useState([
    {
      id: 1,
      title: 'Road Construction - Ring Road Expansion',
      description: 'Construction and expansion of 5km ring road section including drainage system and street lighting.',
      category: 'Infrastructure',
      budget: 'NPR 25,000,000',
      location: 'Kathmandu Valley',
      status: 'active',
      deadline: '2025-12-15',
      documents: [{ name: 'Tech Specs.pdf' }, { name: 'BOQ.pdf' }],
      requirements: ['Civil License', '5 Years Experience', 'Equipment Ownership'],
      evaluationCriteria: [
        { criterion: 'Technical', weight: '40%' },
        { criterion: 'Financial', weight: '35%' },
        { criterion: 'Experience', weight: '25%' }
      ],
      bidsCount: 8,
      createdBy: 'Department of Roads',
      contactInfo: { name: 'Er. Ramesh Shrestha', email: 'tender@roads.gov.np', phone: '01-4221234' }
    },
    {
      id: 2,
      title: 'School Building Construction',
      description: 'Construction of 3-story school building with 12 classrooms, library, and administrative blocks.',
      category: 'Construction',
      budget: 'NPR 18,000,000',
      location: 'Lalitpur',
      status: 'active',
      deadline: '2025-12-05',
      documents: [{ name: 'Drawings.pdf' }],
      requirements: ['Building License', 'ISO 9001'],
      evaluationCriteria: [
        { criterion: 'Technical', weight: '45%' },
        { criterion: 'Price', weight: '30%' },
        { criterion: 'Timeline', weight: '25%' }
      ],
      bidsCount: 12,
      createdBy: 'Ministry of Education',
      contactInfo: { name: 'Dr. Anita Sharma', email: 'edu@gov.np', phone: '01-5525678' }
    },
    {
      id: 3,
      title: 'Municipal Waste Management System',
      description: 'Supply and installation of automated waste sorting units for Ward 4 & 5.',
      category: 'Utilities',
      budget: 'NPR 6,500,000',
      location: 'Pokhara',
      status: 'active',
      deadline: '2025-12-20',
      documents: [{ name: 'RFP.pdf' }],
      requirements: ['Supply License', 'Waste Mgmt Experience'],
      evaluationCriteria: [{ criterion: 'Price', weight: '60%' }, { criterion: 'Technical', weight: '40%' }],
      bidsCount: 4,
      createdBy: 'Pokhara Metropolitan',
      contactInfo: { name: 'Mr. Gurung', email: 'pokhara@gov.np', phone: '061-123456' }
    }
  ]);

  // Mock Data: User Bids
  const [userBids, setUserBids] = useState([
    {
      id: 101,
      tenderId: 2,
      tenderTitle: 'School Building Construction',
      companyName: 'Himalayan Construction Ltd.',
      bidAmount: 'NPR 17,200,000',
      submittedDate: '2025-11-18',
      status: 'pending',
      evaluationScore: null
    },
    {
      id: 102,
      tenderId: 99, // Old tender
      tenderTitle: 'Water Supply Maintenance',
      companyName: 'Himalayan Construction Ltd.',
      bidAmount: 'NPR 7,500,000',
      submittedDate: '2025-10-05',
      status: 'approved',
      evaluationScore: 92
    }
  ]);

  // ================= HELPERS =================

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getBidStatusInfo = (status) => {
    switch(status) {
      case 'approved': return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Approved' };
      case 'rejected': return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rejected' };
      case 'pending': return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Under Review' };
      default: return { color: 'bg-gray-100 text-gray-800', icon: AlertCircle, label: status };
    }
  };

  const hasAppliedForTender = (tenderId) => userBids.some(bid => bid.tenderId === tenderId);

  // ================= HANDLERS =================

  const handleOpenBidModal = (tender) => {
    setSelectedTender(tender);
    // Reset form but pre-fill with user profile data where relevant
    setBidApplication({
      tenderId: tender.id,
      bidAmount: '',
      technicalProposal: '',
      companyExperience: 'We have successfully completed 15+ similar projects in the last 5 years...',
      projectTimeline: '',
      qualifications: 'Class A Contractor License, ISO 9001 Certified...',
      selectedVaultDocs: userProfile.savedDocuments.map(d => d.id), // Auto-select all vault docs by default
      newDocuments: [],
      additionalComments: ''
    });
    setShowBidModal(true);
    setShowTenderModal(false);
  };

  const handleToggleVaultDoc = (docId) => {
    setBidApplication(prev => {
      const exists = prev.selectedVaultDocs.includes(docId);
      if (exists) {
        return { ...prev, selectedVaultDocs: prev.selectedVaultDocs.filter(id => id !== docId) };
      }
      return { ...prev, selectedVaultDocs: [...prev.selectedVaultDocs, docId] };
    });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setBidApplication(prev => ({
      ...prev,
      newDocuments: [...prev.newDocuments, ...files]
    }));
  };

  const handleRemoveNewFile = (index) => {
    setBidApplication(prev => ({
      ...prev,
      newDocuments: prev.newDocuments.filter((_, i) => i !== index)
    }));
  };

  const handleSubmitBid = (e) => {
    e.preventDefault();
    
    // Combine saved docs and new docs for the final submission record
    const submittedDocs = [
      ...userProfile.savedDocuments.filter(d => bidApplication.selectedVaultDocs.includes(d.id)).map(d => d.name),
      ...bidApplication.newDocuments.map(f => f.name)
    ];

    const newBid = {
      id: Date.now(),
      tenderId: bidApplication.tenderId,
      tenderTitle: selectedTender.title,
      companyName: userProfile.companyName,
      bidAmount: `NPR ${parseInt(bidApplication.bidAmount).toLocaleString()}`,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      documents: submittedDocs,
      evaluationScore: null
    };

    setUserBids([newBid, ...userBids]);
    setShowBidModal(false);
    setShowSuccessModal(true);
  };

  // ================= FILTERING =================

  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tender.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || tender.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredBids = userBids.filter(bid => {
    if (activeTab === 'applied') return true;
    if (activeTab === 'awarded') return bid.status === 'approved';
    return false;
  });

  const stats = {
    active: tenders.length,
    applied: userBids.length,
    awarded: userBids.filter(b => b.status === 'approved').length,
    successRate: userBids.length ? Math.round((userBids.filter(b => b.status === 'approved').length / userBids.length) * 100) : 0
  };

  // ================= RENDER =================

  return (
    <>
      <UserHeader title="Tenders Marketplace" />
      
      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Top Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Tenders', val: stats.active, icon: FileText, color: 'bg-blue-500' },
            { label: 'My Applications', val: stats.applied, icon: Send, color: 'bg-purple-500' },
            { label: 'Awarded Contracts', val: stats.awarded, icon: Award, color: 'bg-green-500' },
            { label: 'Success Rate', val: `${stats.successRate}%`, icon: BarChart3, color: 'bg-orange-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.val}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
              <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center text-white`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[600px] flex flex-col">
          
          {/* Tabs & Filters Toolbar */}
          <div className="p-4 border-b border-gray-200 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50 rounded-t-xl">
            
            {/* Tabs */}
            <div className="flex p-1 bg-gray-200 rounded-lg">
              {['active', 'applied', 'awarded'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'active' ? 'Marketplace' : tab === 'applied' ? 'My Bids' : 'Awards'}
                </button>
              ))}
            </div>

            {/* Search & Filter (Only show on Marketplace tab) */}
            {activeTab === 'active' && (
              <div className="flex w-full lg:w-auto gap-2">
                <div className="relative flex-1 lg:w-64">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search tenders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="all">All Categories</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Construction">Construction</option>
                  <option value="Utilities">Utilities</option>
                </select>
              </div>
            )}
          </div>

          {/* Content Body */}
          <div className="p-6 flex-1">
            
            {/* Active Tenders Grid */}
            {activeTab === 'active' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredTenders.length === 0 ? (
                  <div className="col-span-full text-center py-12 text-gray-500">No active tenders found matching your criteria.</div>
                ) : (
                  filteredTenders.map(tender => {
                    const applied = hasAppliedForTender(tender.id);
                    const daysLeft = getDaysRemaining(tender.deadline);
                    
                    return (
                      <div key={tender.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all bg-white group relative">
                        {applied && (
                          <div className="absolute top-4 right-4 bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Applied
                          </div>
                        )}
                        
                        <div className="flex items-start justify-between mb-3">
                          <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-md mb-2">
                            {tender.category}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {tender.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tender.description}</p>

                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" /> {tender.location}
                          </div>
                          <div className="flex items-center gap-2 font-medium text-gray-900">
                            <DollarSign className="w-4 h-4 text-gray-400" /> {tender.budget}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" /> {tender.bidsCount} Bids
                          </div>
                          <div className={`flex items-center gap-2 ${daysLeft <= 7 ? 'text-orange-600' : 'text-green-600'}`}>
                            <Calendar className="w-4 h-4" /> {daysLeft} Days Left
                          </div>
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-gray-100">
                          <button 
                            onClick={() => { setSelectedTender(tender); setShowTenderModal(true); }}
                            className="flex-1 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors"
                          >
                            View Details
                          </button>
                          {!applied && (
                            <button 
                              onClick={() => handleOpenBidModal(tender)}
                              className="flex-1 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                            >
                              Apply Now <Send className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* My Bids / Awarded Table */}
            {(activeTab === 'applied' || activeTab === 'awarded') && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-gray-500 text-xs uppercase border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-3 font-medium">Tender Details</th>
                      <th className="px-4 py-3 font-medium">Bid Amount</th>
                      <th className="px-4 py-3 font-medium">Submitted Date</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Score</th>
                      <th className="px-4 py-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {filteredBids.length === 0 ? (
                      <tr><td colSpan="6" className="px-4 py-8 text-center text-gray-500">No records found.</td></tr>
                    ) : (
                      filteredBids.map(bid => {
                        const status = getBidStatusInfo(bid.status);
                        return (
                          <tr key={bid.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="px-4 py-4">
                              <div className="font-medium text-gray-900">{bid.tenderTitle}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{bid.companyName}</div>
                            </td>
                            <td className="px-4 py-4 font-medium">{bid.bidAmount}</td>
                            <td className="px-4 py-4 text-gray-600">{bid.submittedDate}</td>
                            <td className="px-4 py-4">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
                                <status.icon className="w-3 h-3" /> {status.label}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              {bid.evaluationScore ? <span className="font-bold text-gray-900">{bid.evaluationScore}/100</span> : '-'}
                            </td>
                            <td className="px-4 py-4 text-right">
                              <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">View Proposal</button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= TENDER DETAILS MODAL ================= */}
      {showTenderModal && selectedTender && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start z-10">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedTender.title}</h2>
                <p className="text-gray-500 text-sm">ID: TND-{selectedTender.id} • Published by {selectedTender.createdBy}</p>
              </div>
              <button onClick={() => setShowTenderModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-8 h-8" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-xs text-blue-600 uppercase font-bold mb-1">Budget</div>
                  <div className="font-bold text-gray-900">{selectedTender.budget}</div>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                  <div className="text-xs text-orange-600 uppercase font-bold mb-1">Deadline</div>
                  <div className="font-bold text-gray-900">{selectedTender.deadline}</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <div className="text-xs text-purple-600 uppercase font-bold mb-1">Location</div>
                  <div className="font-bold text-gray-900">{selectedTender.location}</div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Project Description</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{selectedTender.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Requirements</h3>
                  <ul className="space-y-2">
                    {selectedTender.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" /> {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Evaluation Criteria</h3>
                  <ul className="space-y-2">
                    {selectedTender.evaluationCriteria.map((crit, i) => (
                      <li key={i} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                        <span className="text-gray-700">{crit.criterion}</span>
                        <span className="font-bold text-gray-900">{crit.weight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Tender Documents</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedTender.documents.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer text-sm text-blue-600">
                      <FileText className="w-4 h-4" /> {doc.name} <Download className="w-3 h-3 ml-1" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50 rounded-b-2xl">
              {!hasAppliedForTender(selectedTender.id) ? (
                <button 
                  onClick={() => handleOpenBidModal(selectedTender)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                  Prepare Bid Application <Send className="w-4 h-4" />
                </button>
              ) : (
                <span className="px-6 py-3 bg-gray-100 text-gray-500 rounded-xl font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Application Submitted
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= BID APPLICATION MODAL ================= */}
      {showBidModal && selectedTender && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-blue-600 text-white p-6 z-10 flex justify-between items-center rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold">Submit Bid Proposal</h2>
                <p className="text-blue-100 text-sm mt-1 opacity-90">For: {selectedTender.title}</p>
              </div>
              <button onClick={() => setShowBidModal(false)} className="text-white/80 hover:text-white">
                <XCircle className="w-8 h-8" />
              </button>
            </div>

            <form onSubmit={handleSubmitBid} className="p-8 space-y-8">
              
              {/* Section 1: Company Info (Read Only from Profile) */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold pb-2 border-b border-gray-200">
                  <Building className="w-5 h-5 text-blue-600" /> Applicant Information
                </div>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Company Name</label>
                    <div className="font-medium text-gray-900">{userProfile.companyName}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Registration No.</label>
                    <div className="font-medium text-gray-900">{userProfile.regNumber}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Contact Person</label>
                    <div className="font-medium text-gray-900">{userProfile.contactPerson}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Email</label>
                    <div className="font-medium text-gray-900">{userProfile.email}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Phone</label>
                    <div className="font-medium text-gray-900">{userProfile.phone}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">PAN/VAT</label>
                    <div className="font-medium text-gray-900">{userProfile.panVat}</div>
                  </div>
                </div>
              </div>

              {/* Section 2: Financial & Technical */}
              <div>
                <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold pb-2 border-b border-gray-200">
                  <FileText className="w-5 h-5 text-blue-600" /> Proposal Details
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bid Amount (NPR) *</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">Rs.</span>
                      <input 
                        type="number" 
                        required
                        value={bidApplication.bidAmount}
                        onChange={e => setBidApplication({...bidApplication, bidAmount: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="0.00"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Tender Budget: {selectedTender.budget}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Timeline (Days) *</label>
                    <input 
                      type="number" 
                      required
                      value={bidApplication.projectTimeline}
                      onChange={e => setBidApplication({...bidApplication, projectTimeline: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Estimated days"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Technical Proposal Summary *</label>
                    <textarea 
                      rows={4}
                      required
                      value={bidApplication.technicalProposal}
                      onChange={e => setBidApplication({...bidApplication, technicalProposal: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      placeholder="Outline your methodology and approach..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Section 3: Documents (The key improvement) */}
              <div>
                <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold pb-2 border-b border-gray-200">
                  <Briefcase className="w-5 h-5 text-blue-600" /> Company Documents
                </div>
                
                {/* Sub-section: Saved Documents (Vault) */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Select from Saved Documents (Vault)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {userProfile.savedDocuments.map(doc => {
                      const isSelected = bidApplication.selectedVaultDocs.includes(doc.id);
                      return (
                        <div 
                          key={doc.id}
                          onClick={() => handleToggleVaultDoc(doc.id)}
                          className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                            isSelected ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded border mr-3 flex items-center justify-center ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'}`}>
                            {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <div className="overflow-hidden">
                            <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                            <p className="text-xs text-gray-500">{doc.type}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-section: New Uploads */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Upload Additional Documents</h4>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
                    <input type="file" id="doc-upload" multiple onChange={handleFileUpload} className="hidden" />
                    <label htmlFor="doc-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600 font-medium">Click to upload specific tender docs</span>
                      <span className="text-xs text-gray-500 mt-1">PDF, DOCX up to 10MB</span>
                    </label>
                  </div>
                  
                  {/* Uploaded Files List */}
                  {bidApplication.newDocuments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {bidApplication.newDocuments.map((file, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded-md text-sm">
                          <span className="flex items-center gap-2 text-gray-700 truncate">
                            <FileCheck className="w-4 h-4 text-green-500" /> {file.name}
                          </span>
                          <button type="button" onClick={() => handleRemoveNewFile(index)} className="text-red-500 hover:text-red-700">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 flex items-center justify-end gap-4 border-t border-gray-200">
                <button 
                  type="button" 
                  onClick={() => setShowBidModal(false)}
                  className="px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  Submit Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= SUCCESS MODAL ================= */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-sm w-full p-8 text-center shadow-2xl transform scale-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Bid Submitted!</h3>
            <p className="text-gray-500 mb-8">
              Your proposal for <span className="font-semibold text-gray-800">{selectedTender?.title}</span> has been successfully recorded.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { setShowSuccessModal(false); setActiveTab('applied'); }}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
              >
                View My Applications
              </button>
              <button 
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}