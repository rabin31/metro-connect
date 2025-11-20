// ============================================
// FILE: app/admin/budget/page.js
// ============================================

'use client';

import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Download, Eye, Trash2, CheckCircle, 
  XCircle, Clock, TrendingUp, FileText, Upload, File, Brain, 
  Target, Zap, Lightbulb, ChevronDown, ChevronUp, Sparkles, 
  Calendar, FolderOpen, FileCheck, AlertCircle
} from 'lucide-react';

export default function AdminBudgetPage() {
  // ================= STATE MANAGEMENT =================
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' or 'reports'
  const [selectedFiscalYear, setSelectedFiscalYear] = useState('2081/82');
  
  // Modals
  const [showAddBudgetModal, setShowAddBudgetModal] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showMonthlyUploadModal, setShowMonthlyUploadModal] = useState(false);
  
  // Data States
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [expandedBudget, setExpandedBudget] = useState(null);
  const [selectedMonthForUpload, setSelectedMonthForUpload] = useState('');

  // ================= CONSTANTS & DATA =================

  const nepaliMonths = [
    "Baisakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin", 
    "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"
  ];

  const fiscalYears = ["2080/81", "2081/82", "2082/83"];

  // Sample: Existing Monthly Reports (Mock Data)
  const [monthlyReports, setMonthlyReports] = useState([
    { id: 1, month: 'Shrawan', year: '2081/82', file: 'Shrawan_Allocation_2081.pdf', status: 'verified', date: '2081-04-15' },
    { id: 2, month: 'Bhadra', year: '2081/82', file: 'Bhadra_Allocation_2081.pdf', status: 'verified', date: '2081-05-12' },
    { id: 3, month: 'Ashwin', year: '2081/82', file: 'Ashwin_Allocation_2081.pdf', status: 'pending', date: '2081-06-10' },
  ]);

  // Sample: Budgets Data
  const budgets = [
    {
      id: 1,
      title: 'Ward 4 Road Expansion (Pich)',
      description: 'Blacktopping and drainage construction for main market area.',
      totalAmount: 50000000,
      allocatedAmount: 35000000,
      usedAmount: 28500000,
      remainingAmount: 21500000,
      fiscalYear: '2081/82',
      status: 'approved',
      priority: 'High',
      department: 'Infrastructure',
      allocations: [
        { department: 'Material Cost', amount: 20000000, used: 18000000 },
        { department: 'Labor Cost', amount: 10000000, used: 7500000 },
      ],
      aiAnalysis: {
        score: 85,
        risk: 'Low',
        insight: 'Utilization is 12% faster than projected timeline.'
      }
    },
    {
      id: 2,
      title: 'Community Health Post Upgrade',
      description: 'Upgrading medical equipment and medicine stock for Ward 7.',
      totalAmount: 3500000,
      allocatedAmount: 2800000,
      usedAmount: 1950000,
      remainingAmount: 1550000,
      fiscalYear: '2081/82',
      status: 'in-progress',
      priority: 'Medium',
      department: 'Health',
      allocations: [],
      aiAnalysis: {
        score: 72,
        risk: 'Medium',
        insight: 'Medicine procurement budget is underutilized.'
      }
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

  const getStatusColor = (status) => {
    switch(status) {
      case 'verified': return 'bg-green-100 text-green-700 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'missing': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getReportForMonth = (month) => {
    return monthlyReports.find(r => r.month === month && r.year === selectedFiscalYear);
  };

  // ================= RENDER =================

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 py-20">
      
      {/* Top Navigation / Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Municipality Budget Admin</h1>
              <p className="text-sm text-gray-500 mt-1">Fiscal Year: <span className="font-semibold text-blue-600">{selectedFiscalYear}</span></p>
            </div>
            
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <div className="bg-gray-100 p-1 rounded-lg flex text-sm font-medium">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 rounded-md transition-all ${activeTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Overview & Projects
                </button>
                <button 
                  onClick={() => setActiveTab('reports')}
                  className={`px-4 py-2 rounded-md transition-all ${activeTab === 'reports' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Monthly Reports
                </button>
              </div>
              
              <button 
                onClick={() => setShowAddBudgetModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                New Allocation
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ================= TAB: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Total Budget (FY {selectedFiscalYear})</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">NPR 52.5 Cr</h3>
                  </div>
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Target className="w-5 h-5" /></div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Utilization Rate</p>
                    <h3 className="text-2xl font-bold text-green-600 mt-1">78.4%</h3>
                  </div>
                  <div className="p-2 bg-green-50 rounded-lg text-green-600"><TrendingUp className="w-5 h-5" /></div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Active Projects</p>
                    <h3 className="text-2xl font-bold text-purple-600 mt-1">12</h3>
                  </div>
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Zap className="w-5 h-5" /></div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">AI Optimization</p>
                    <h3 className="text-2xl font-bold text-orange-600 mt-1">High</h3>
                  </div>
                  <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Brain className="w-5 h-5" /></div>
                </div>
              </div>
            </div>

            {/* Budget List */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h2 className="font-semibold text-gray-900">Project Allocations</h2>
                <div className="flex gap-2">
                  <select className="text-sm border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
                    <option>All Departments</option>
                    <option>Infrastructure</option>
                    <option>Health</option>
                    <option>Education</option>
                  </select>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {budgets.map((budget) => (
                  <div key={budget.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {budget.department}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            budget.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {budget.priority} Priority
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{budget.title}</h3>
                        <p className="text-gray-500 text-sm mt-1">{budget.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                         <button 
                           onClick={() => setShowAnalysisModal(true)}
                           className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-purple-50 text-purple-700 rounded-md hover:bg-purple-100 border border-purple-200 transition-colors"
                         >
                           <Sparkles className="w-3.5 h-3.5" /> AI Analysis
                         </button>
                         <button 
                           onClick={() => setExpandedBudget(expandedBudget === budget.id ? null : budget.id)}
                           className="p-2 text-gray-400 hover:text-gray-600"
                         >
                           {expandedBudget === budget.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                         </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 bg-gray-50 rounded-lg p-4 border border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Total</p>
                        <p className="font-semibold text-gray-900">{formatCurrency(budget.totalAmount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Allocated</p>
                        <p className="font-semibold text-blue-600">{formatCurrency(budget.allocatedAmount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Used</p>
                        <p className="font-semibold text-green-600">{formatCurrency(budget.usedAmount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Remaining</p>
                        <p className="font-semibold text-orange-600">{formatCurrency(budget.remainingAmount)}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Utilization Progress</span>
                        <span>{Math.round((budget.usedAmount / budget.totalAmount) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full transition-all" 
                          style={{ width: `${(budget.usedAmount / budget.totalAmount) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB: MONTHLY REPORTS (NEPALI CALENDAR) ================= */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Controls */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Monthly Allocation Reports</h2>
                <p className="text-sm text-gray-500">Upload and manage PDF reports for each Nepali month.</p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Fiscal Year:</label>
                <div className="relative">
                  <select 
                    value={selectedFiscalYear}
                    onChange={(e) => setSelectedFiscalYear(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-32 p-2.5 pr-8"
                  >
                    {fiscalYears.map(year => <option key={year} value={year}>{year}</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-2 top-3 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Months Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {nepaliMonths.map((month, index) => {
                const report = getReportForMonth(month);
                const isUploaded = !!report;
                
                return (
                  <div key={month} className={`group relative bg-white rounded-xl border transition-all hover:shadow-md ${isUploaded ? 'border-gray-200' : 'border-dashed border-gray-300 bg-gray-50/50'}`}>
                    
                    {/* Card Header */}
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <h3 className="font-bold text-gray-900">{month}</h3>
                      </div>
                      {isUploaded ? (
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                          Missing
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex flex-col items-center justify-center min-h-[140px]">
                      {isUploaded ? (
                        <div className="text-center w-full">
                          <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 text-red-500">
                            <FileText className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-medium text-gray-900 truncate px-2">{report.file}</p>
                          <p className="text-xs text-gray-500 mt-1">Uploaded: {report.date}</p>
                          
                          <div className="flex gap-2 mt-4 justify-center">
                            <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors" title="Download">
                              <Download className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <button 
                            onClick={() => {
                              setSelectedMonthForUpload(month);
                              setShowMonthlyUploadModal(true);
                            }}
                            className="flex flex-col items-center gap-2 group-hover:scale-105 transition-transform"
                          >
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                              <Upload className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600">Upload Report</span>
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {/* Footer context */}
                    <div className="px-4 py-2 bg-gray-50 text-xs text-gray-400 text-center border-t border-gray-100 rounded-b-xl">
                      FY {selectedFiscalYear} • {month} Allocation
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ================= MODAL: UPLOAD MONTHLY REPORT ================= */}
      {showMonthlyUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-900">Upload Monthly Report</h3>
                <p className="text-sm text-gray-500">{selectedMonthForUpload}, {selectedFiscalYear}</p>
              </div>
              <button onClick={() => setShowMonthlyUploadModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-xl p-8 text-center hover:bg-blue-50 transition-colors cursor-pointer">
                <FolderOpen className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                <p className="text-blue-900 font-medium mb-1">Click to upload PDF</p>
                <p className="text-blue-600 text-sm">or drag and drop</p>
                <p className="text-xs text-gray-400 mt-4">Only .pdf files allowed (Max 10MB)</p>
                <input type="file" accept=".pdf" className="hidden" />
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-100 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-yellow-800">
                    <span className="font-semibold">Admin Note:</span> This report will be publicly accessible on the transparency portal once verified.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button 
                onClick={() => setShowMonthlyUploadModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-lg shadow-blue-200">
                Upload Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: AI ANALYSIS (Existing) ================= */}
      {showAnalysisModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg text-purple-600"><Brain className="w-6 h-6" /></div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">AI Insight Report</h3>
                <p className="text-gray-500 text-sm">Generated for Infrastructure Allocation</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-sm text-green-600 font-medium mb-1">Efficiency Score</p>
                <p className="text-3xl font-bold text-green-700">92<span className="text-lg text-green-500">/100</span></p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-sm text-blue-600 font-medium mb-1">Projected Savings</p>
                <p className="text-3xl font-bold text-blue-700">12.5%</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-500" /> Key Recommendations</h4>
              <ul className="space-y-3">
                <li className="flex gap-3 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  Reallocate surplus funds from material budget to labor to accelerate Ward 4 completion.
                </li>
                <li className="flex gap-3 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  Current spending trajectory suggests project will complete 2 weeks ahead of schedule.
                </li>
              </ul>
            </div>

            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setShowAnalysisModal(false)}
                className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
              >
                Close Analysis
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}