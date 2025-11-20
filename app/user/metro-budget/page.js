// ============================================
// FILE: app/user/budget/page.js
// ============================================

'use client';

import React, { useState } from 'react';
import { 
  Search, Filter, Download, Eye, DollarSign, TrendingUp, 
  CheckCircle, Lightbulb, Target, Users, MapPin, Calendar, 
  FileText, ThumbsUp, ThumbsDown, MessageCircle, Share2, 
  Sparkles, Brain, ChevronDown, ChevronUp, BarChart3, AlertCircle
} from 'lucide-react';

export default function PublicBudgetAllocationPage() {
  // ================= STATE =================
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' or 'reports'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [expandedBudget, setExpandedBudget] = useState(null);
  const [selectedFiscalYear, setSelectedFiscalYear] = useState('2081/82');

  // ================= MOCK DATA =================

  // Nepali Months (Fiscal Year Order)
  const fiscalMonths = [
    { name: "Shrawan", status: "published", file: "FY8182_Shrawan_Report.pdf", date: "2081-04-32" },
    { name: "Bhadra", status: "published", file: "FY8182_Bhadra_Report.pdf", date: "2081-05-31" },
    { name: "Ashwin", status: "published", file: "FY8182_Ashwin_Report.pdf", date: "2081-06-30" },
    { name: "Kartik", status: "pending", file: null, date: null },
    { name: "Mangsir", status: "pending", file: null, date: null },
    { name: "Poush", status: "pending", file: null, date: null },
    { name: "Magh", status: "future", file: null, date: null },
    { name: "Falgun", status: "future", file: null, date: null },
    { name: "Chaitra", status: "future", file: null, date: null },
    { name: "Baisakh", status: "future", file: null, date: null },
    { name: "Jestha", status: "future", file: null, date: null },
    { name: "Ashadh", status: "future", file: null, date: null },
  ];

  const projects = [
    {
      id: 1,
      title: 'Ward 4 Main Road Blacktopping',
      description: 'Upgrading the 2km stretch from Chowk to Temple with drainage system.',
      totalAmount: 50000000,
      allocatedAmount: 35000000,
      usedAmount: 28500000,
      category: 'Infrastructure',
      status: 'active', // active, completed, planned
      location: 'Ward No. 4',
      fiscalYear: '2081/82',
      contractor: 'Himalayan Builders Pvt Ltd',
      aiAnalysis: {
        efficiency: 92, // Score out of 100
        status: 'On Track',
        summary: 'Project is progressing 12% faster than estimated timeline. Material costs are within budget.',
        impact: 'High - Benefits ~5,000 daily commuters'
      },
      engagement: { upvotes: 156, downvotes: 12, comments: 45 }
    },
    {
      id: 2,
      title: 'Community Health Post Upgrade',
      description: 'Procurement of X-Ray machines and medicine stock for Ward 7 Health Post.',
      totalAmount: 3500000,
      allocatedAmount: 3500000,
      usedAmount: 1200000,
      category: 'Health',
      status: 'active',
      location: 'Ward No. 7',
      fiscalYear: '2081/82',
      contractor: 'National Med Supply',
      aiAnalysis: {
        efficiency: 65,
        status: 'Delayed',
        summary: 'Procurement process is slower than expected due to vendor delays.',
        impact: 'Critical - Essential healthcare'
      },
      engagement: { upvotes: 89, downvotes: 5, comments: 23 }
    },
    {
      id: 3,
      title: 'Secondary School Digital Lab',
      description: 'Installation of 25 computers and internet networking.',
      totalAmount: 2500000,
      allocatedAmount: 2500000,
      usedAmount: 2500000,
      category: 'Education',
      status: 'completed',
      location: 'Ward No. 2',
      fiscalYear: '2081/82',
      contractor: 'InfoTech Solutions',
      aiAnalysis: {
        efficiency: 98,
        status: 'Completed',
        summary: 'Project completed under budget with high quality standards verified.',
        impact: 'High - 400 students benefitting'
      },
      engagement: { upvotes: 210, downvotes: 2, comments: 56 }
    }
  ];

  // ================= HELPERS =================
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'NPR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-600';
    if (percentage >= 60) return 'bg-blue-600';
    return 'bg-yellow-500';
  };

  const getEfficiencyBadge = (score) => {
    if (score >= 90) return { color: 'text-green-700 bg-green-100', label: 'Excellent Efficiency' };
    if (score >= 70) return { color: 'text-blue-700 bg-blue-100', label: 'Good Efficiency' };
    return { color: 'text-orange-700 bg-orange-100', label: 'Needs Improvement' };
  };

  const filteredProjects = projects.filter(p => 
    (filterCategory === 'all' || p.category === filterCategory) &&
    (p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // ================= RENDER =================

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Header & Title */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-bold mb-4">
          Fiscal Year {selectedFiscalYear}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Municipality Budget Transparency Portal
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Track how public funds are allocated and utilized in your ward. Powered by AI analysis for full transparency.
        </p>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-8 flex flex-col sm:flex-row gap-2">
          <button 
            onClick={() => setActiveTab('projects')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              activeTab === 'projects' ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Target className="w-5 h-5" /> Project Allocations
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              activeTab === 'reports' ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-5 h-5" /> Monthly Expenditure Reports
          </button>
        </div>

        {/* ================= TAB: ACTIVE PROJECTS ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            
            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by Project Name or Ward..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
                {['all', 'Infrastructure', 'Health', 'Education'].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                      filterCategory === cat ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat === 'all' ? 'All Sectors' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects List */}
            <div className="grid gap-6">
              {filteredProjects.map(project => {
                const percentage = Math.round((project.usedAmount / project.totalAmount) * 100);
                const efficiencyInfo = getEfficiencyBadge(project.aiAnalysis.efficiency);
                
                return (
                  <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    
                    {/* Card Header */}
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase rounded-full tracking-wide">
                              {project.category}
                            </span>
                            <span className="flex items-center gap-1 text-sm text-gray-500 font-medium">
                              <MapPin className="w-4 h-4" /> {project.location}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{project.title}</h3>
                          <p className="text-gray-600 text-sm">{project.description}</p>
                        </div>
                        
                        {/* Financial Snapshot */}
                        <div className="text-right bg-gray-50 p-3 rounded-lg border border-gray-100 min-w-[200px]">
                          <p className="text-xs text-gray-500 uppercase font-semibold">Total Budget</p>
                          <p className="text-lg font-bold text-gray-900">{formatCurrency(project.totalAmount)}</p>
                          <div className="mt-2">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-600">Utilized</span>
                              <span className="font-bold text-gray-900">{percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${getProgressColor(percentage)}`} style={{ width: `${percentage}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI & Details Body */}
                    <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-lg hidden sm:block">
                          <Brain className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-bold text-gray-900">AI Project Analysis</h4>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${efficiencyInfo.color}`}>
                              {efficiencyInfo.label} ({project.aiAnalysis.efficiency}/100)
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed mb-3">
                            {project.aiAnalysis.summary}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-white px-3 py-1.5 rounded border border-gray-200">
                              <Target className="w-3.5 h-3.5 text-blue-500" /> Impact: {project.aiAnalysis.impact}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-white px-3 py-1.5 rounded border border-gray-200">
                              <Users className="w-3.5 h-3.5 text-orange-500" /> Contractor: {project.contractor}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Citizen Engagement Footer */}
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                      <div className="flex gap-6 text-sm">
                        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
                          <ThumbsUp className="w-4 h-4" /> Support ({project.engagement.upvotes})
                        </button>
                        <button className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors font-medium">
                          <AlertCircle className="w-4 h-4" /> Report Issue
                        </button>
                      </div>
                      <button 
                        onClick={() => setExpandedBudget(expandedBudget === project.id ? null : project.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                      >
                        View Full Details <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Expanded Details (Mock) */}
                    {expandedBudget === project.id && (
                      <div className="p-6 border-t border-gray-200 bg-white animate-in slide-in-from-top-2">
                        <h4 className="font-bold text-gray-900 mb-4">Detailed Expenditure Breakdown</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between p-2 bg-gray-50 rounded">
                            <span>Material Costs</span>
                            <span className="font-medium text-gray-900">{formatCurrency(project.totalAmount * 0.6)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-gray-50 rounded">
                            <span>Labor Costs</span>
                            <span className="font-medium text-gray-900">{formatCurrency(project.totalAmount * 0.3)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-gray-50 rounded">
                            <span>Equipment Rental</span>
                            <span className="font-medium text-gray-900">{formatCurrency(project.totalAmount * 0.1)}</span>
                          </div>
                        </div>
                        <button className="mt-4 w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium flex items-center justify-center gap-2">
                          <Download className="w-4 h-4" /> Download Full Audit Report (PDF)
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB: MONTHLY REPORTS (NEPALI CALENDAR) ================= */}
        {activeTab === 'reports' && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center mb-8">
              <div className="inline-flex p-3 rounded-full bg-green-100 text-green-600 mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Monthly Expenditure Reports</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Transparency is our priority. Here you can download the official monthly financial reports verified by the Municipality Office for Fiscal Year {selectedFiscalYear}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {fiscalMonths.map((month, index) => (
                <div 
                  key={index}
                  className={`relative rounded-xl border p-5 transition-all ${
                    month.status === 'published' 
                      ? 'bg-white border-gray-200 hover:shadow-md hover:border-blue-300' 
                      : 'bg-gray-50 border-gray-100 opacity-75'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className={`w-5 h-5 ${month.status === 'published' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <h3 className="font-bold text-gray-900 text-lg">{month.name}</h3>
                    </div>
                    {month.status === 'published' && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>

                  {month.status === 'published' ? (
                    <div className="space-y-3">
                      <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                        Published: {month.date}
                      </div>
                      <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                        <Download className="w-4 h-4" /> Download PDF
                      </button>
                    </div>
                  ) : (
                    <div className="h-[74px] flex items-center justify-center border border-dashed border-gray-200 rounded-lg">
                      <span className="text-sm text-gray-400 italic">
                        {month.status === 'future' ? 'Upcoming' : 'Processing...'}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}