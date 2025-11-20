// ============================================
// FILE: app/user/emergency/page.js
// ============================================

'use client';

import React, { useState, useEffect } from 'react';
import UserHeader from '@/components/user/user-header';
import { 
  Bell, 
  AlertTriangle,
  CloudRain,
  AlertCircle,
  Megaphone,
  Clock,
  MapPin,
  Users,
  Eye,
  Volume2,
  VolumeX,
  Filter,
  Search,
  Shield,
  Navigation
} from 'lucide-react';

export default function UserEmergencyAlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showAlertModal, setShowAlertModal] = useState(false);

  // Mock current user location
  const userLocation = "Central District";

  // Sample emergency alerts data
  const sampleAlerts = [
    {
      id: 1,
      title: 'Heavy Rainfall Warning',
      message: 'Heavy rainfall expected in metropolitan area with potential flooding. Avoid low-lying areas and stay indoors if possible. Emergency services are on standby.',
      type: 'rainfall',
      severity: 'high',
      status: 'active',
      areas: ['Central District', 'Eastern Suburbs', 'Northern Sector'],
      sentAt: '2025-11-20 14:30',
      sentBy: 'Meteorological Department',
      instructions: [
        'Avoid traveling unless necessary',
        'Stay away from flooded areas',
        'Keep emergency contacts handy',
        'Monitor weather updates regularly'
      ],
      emergencyContacts: [
        { name: 'Emergency Services', number: '100' },
        { name: 'Disaster Management', number: '1133' },
        { name: 'Flood Control', number: '01-4221234' }
      ]
    },
    {
      id: 2,
      title: 'Earthquake Safety Alert',
      message: 'Minor tremors felt in the region. No immediate damage reported. Follow earthquake safety protocols and be prepared for aftershocks.',
      type: 'earthquake',
      severity: 'medium',
      status: 'active',
      areas: ['Entire City', 'Surrounding Areas'],
      sentAt: '2025-11-19 09:15',
      sentBy: 'Disaster Management Authority',
      instructions: [
        'Drop, Cover, and Hold On',
        'Stay away from windows and heavy objects',
        'Do not use elevators',
        'Check for gas leaks after shaking stops'
      ],
      emergencyContacts: [
        { name: 'Emergency Services', number: '100' },
        { name: 'Earthquake Helpline', number: '01-5567890' },
        { name: 'Hospital Emergency', number: '102' }
      ]
    },
    {
      id: 3,
      title: 'Water Supply Interruption',
      message: 'Emergency repair work on main pipeline. Water supply will be affected in western areas for the next 6 hours. Water tankers have been deployed.',
      type: 'utility',
      severity: 'medium',
      status: 'active',
      areas: ['Western Sector', 'Industrial Area'],
      sentAt: '2025-11-20 08:00',
      sentBy: 'Water Department',
      instructions: [
        'Store water for essential needs',
        'Use water sparingly',
        'Check water tanker locations on city app',
        'Boil water before use when supply resumes'
      ],
      emergencyContacts: [
        { name: 'Water Department', number: '01-4412345' },
        { name: 'Municipal Helpdesk', number: '01-4433221' }
      ]
    },
    {
      id: 4,
      title: 'Traffic Diversion Alert',
      message: 'Republic Day parade rehearsal in progress. Major traffic diversions in central areas until 2 PM. Use alternative routes.',
      type: 'announcement',
      severity: 'low',
      status: 'active',
      areas: ['City Center', 'Administrative Zone'],
      sentAt: '2025-11-20 07:00',
      sentBy: 'Traffic Police Department',
      instructions: [
        'Follow diversion signs',
        'Use public transport if possible',
        'Allow extra travel time',
        'Check real-time traffic updates'
      ],
      emergencyContacts: [
        { name: 'Traffic Police', number: '103' },
        { name: 'Traffic Helpline', number: '01-5522334' }
      ]
    },
    {
      id: 5,
      title: 'Cyclone Precaution Advisory',
      message: 'Heavy winds and storms expected in coastal areas. Secure outdoor objects and avoid beach areas.',
      type: 'cyclone',
      severity: 'high',
      status: 'expired',
      areas: ['Coastal Areas', 'Southern District'],
      sentAt: '2025-11-15 16:45',
      sentBy: 'Disaster Management Authority',
      instructions: [
        'Secure loose outdoor items',
        'Stay away from beaches',
        'Keep emergency kit ready',
        'Monitor weather updates'
      ],
      emergencyContacts: [
        { name: 'Cyclone Helpline', number: '01-6677889' },
        { name: 'Coast Guard', number: '01-7788990' }
      ]
    },
    {
      id: 6,
      title: 'Health Advisory - Heat Wave',
      message: 'Extreme heat conditions expected. Temperature may reach 40°C. Stay hydrated and avoid outdoor activities during peak hours.',
      type: 'health',
      severity: 'medium',
      status: 'active',
      areas: ['All Areas'],
      sentAt: '2025-11-21 10:00',
      sentBy: 'Health Department',
      instructions: [
        'Drink plenty of water',
        'Avoid direct sunlight 12 PM - 4 PM',
        'Wear light-colored clothing',
        'Check on elderly neighbors'
      ],
      emergencyContacts: [
        { name: 'Health Emergency', number: '102' },
        { name: 'Heat Stroke Helpline', number: '01-3344556' }
      ]
    }
  ];

  // Initialize alerts
  useEffect(() => {
    setAlerts(sampleAlerts);
    
    // Simulate receiving a new alert
    const timer = setTimeout(() => {
      const newAlert = {
        id: 7,
        title: 'New: Road Closure Update',
        message: 'Emergency road repair on Main Street. Expect delays until 6 PM today.',
        type: 'announcement',
        severity: 'medium',
        status: 'active',
        areas: ['Central District', 'Main Street Area'],
        sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        sentBy: 'City Maintenance',
        instructions: [
          'Use alternate routes',
          'Follow detour signs',
          'Expect traffic delays',
          'Public transport routes unchanged'
        ],
        emergencyContacts: [
          { name: 'City Maintenance', number: '01-4455667' },
          { name: 'Traffic Info', number: '103' }
        ]
      };
      
      setAlerts(prev => [newAlert, ...prev]);
      
      // Play alert sound if enabled
      if (soundEnabled) {
        // In a real app, you would play an alert sound here
        console.log('🔊 Playing alert sound');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [soundEnabled]);

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => {
    const matchesType = filterType === 'all' || alert.type === filterType;
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.areas.some(area => area.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesType && matchesSeverity && matchesSearch;
  });

  // Get alert type icon and color
  const getAlertTypeInfo = (type) => {
    switch(type) {
      case 'rainfall':
        return { 
          icon: CloudRain, 
          color: 'bg-blue-100 text-blue-700 border-blue-200',
          label: 'Rainfall',
          bgColor: 'bg-blue-50'
        };
      case 'earthquake':
        return { 
          icon: AlertTriangle, 
          color: 'bg-orange-100 text-orange-700 border-orange-200',
          label: 'Earthquake',
          bgColor: 'bg-orange-50'
        };
      case 'cyclone':
        return { 
          icon: AlertCircle, 
          color: 'bg-red-100 text-red-700 border-red-200',
          label: 'Cyclone',
          bgColor: 'bg-red-50'
        };
      case 'utility':
        return { 
          icon: Megaphone, 
          color: 'bg-indigo-100 text-indigo-700 border-indigo-200',
          label: 'Utility',
          bgColor: 'bg-indigo-50'
        };
      case 'health':
        return { 
          icon: Shield, 
          color: 'bg-purple-100 text-purple-700 border-purple-200',
          label: 'Health',
          bgColor: 'bg-purple-50'
        };
      case 'announcement':
        return { 
          icon: Bell, 
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          label: 'Announcement',
          bgColor: 'bg-gray-50'
        };
      default:
        return { 
          icon: Bell, 
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          label: 'Alert',
          bgColor: 'bg-gray-50'
        };
    }
  };

  // Get severity color and label
  const getSeverityInfo = (severity) => {
    switch(severity) {
      case 'high':
        return { 
          color: 'bg-red-500', 
          label: 'High',
          textColor: 'text-red-700',
          bgColor: 'bg-red-100'
        };
      case 'medium':
        return { 
          color: 'bg-yellow-500', 
          label: 'Medium',
          textColor: 'text-yellow-700',
          bgColor: 'bg-yellow-100'
        };
      case 'low':
        return { 
          color: 'bg-green-500', 
          label: 'Low',
          textColor: 'text-green-700',
          bgColor: 'bg-green-100'
        };
      default:
        return { 
          color: 'bg-gray-500', 
          label: 'Unknown',
          textColor: 'text-gray-700',
          bgColor: 'bg-gray-100'
        };
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-gray-100 text-gray-700 border-gray-200';
  };

  // Format date and time
  const formatDateTime = (dateTimeStr) => {
    const date = new Date(dateTimeStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Check if alert affects user's location
  const affectsUserLocation = (alert) => {
    return alert.areas.some(area => 
      area.toLowerCase().includes('all areas') || 
      area.toLowerCase().includes('entire city') ||
      area.toLowerCase().includes(userLocation.toLowerCase())
    );
  };

  // Stats calculation
  const stats = {
    totalActive: alerts.filter(alert => alert.status === 'active').length,
    highSeverity: alerts.filter(alert => alert.status === 'active' && alert.severity === 'high').length,
    affectingYou: alerts.filter(alert => alert.status === 'active' && affectsUserLocation(alert)).length,
    newToday: alerts.filter(alert => {
      const alertDate = new Date(alert.sentAt).toDateString();
      const today = new Date().toDateString();
      return alertDate === today;
    }).length
  };

  // Open alert details
  const openAlertDetails = (alert) => {
    setSelectedAlert(alert);
    setShowAlertModal(true);
  };

  return (
    <>
      <UserHeader title="Emergency Alerts" />
      <div className="pt-16">
        <div className="w-full p-4 md:p-8">
          
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Emergency Alerts</h1>
              <p className="text-gray-600">Stay informed about important updates and emergencies</p>
            </div>
            <div className="flex items-center gap-4 mt-4 lg:mt-0">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                  soundEnabled 
                    ? 'bg-green-100 text-green-700 border-green-300' 
                    : 'bg-gray-100 text-gray-700 border-gray-300'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                {soundEnabled ? 'Sound On' : 'Sound Off'}
              </button>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg border border-blue-200">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{userLocation}</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 md:p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.totalActive}</p>
                  <p className="text-sm text-gray-600">Active Alerts</p>
                </div>
                <div className="bg-blue-500 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 md:p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.highSeverity}</p>
                  <p className="text-sm text-gray-600">High Severity</p>
                </div>
                <div className="bg-red-500 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 md:p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.affectingYou}</p>
                  <p className="text-sm text-gray-600">Affecting You</p>
                </div>
                <div className="bg-orange-500 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center">
                  <Navigation className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 md:p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.newToday}</p>
                  <p className="text-sm text-gray-600">New Today</p>
                </div>
                <div className="bg-green-500 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Bell className="w-4 h-4 text-green-500" />
                <span>Real-time alerts • Auto-updates every 30 seconds</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                {/* Search */}
                <div className="relative flex-1 sm:min-w-[250px]">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search alerts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                {/* Type Filter */}
                <div className="relative">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="appearance-none px-3 py-2 pr-8 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer min-w-[140px]"
                  >
                    <option value="all">All Types</option>
                    <option value="announcement">Announcement</option>
                    <option value="rainfall">Rainfall</option>
                    <option value="earthquake">Earthquake</option>
                    <option value="cyclone">Cyclone</option>
                    <option value="utility">Utility</option>
                    <option value="health">Health</option>
                  </select>
                  <Filter className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Severity Filter */}
                <div className="relative">
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="appearance-none px-3 py-2 pr-8 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white cursor-pointer min-w-[140px]"
                  >
                    <option value="all">All Severity</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <Filter className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No alerts found</h3>
                <p className="text-gray-600">Try adjusting your search or filters</p>
              </div>
            ) : (
              filteredAlerts.map(alert => {
                const TypeIcon = getAlertTypeInfo(alert.type).icon;
                const severityInfo = getSeverityInfo(alert.severity);
                const typeInfo = getAlertTypeInfo(alert.type);
                const affectsUser = affectsUserLocation(alert);
                
                return (
                  <div 
                    key={alert.id} 
                    className={`bg-white rounded-xl border-2 p-4 md:p-6 transition-all hover:shadow-md ${
                      affectsUser ? 'border-orange-300 bg-orange-50' : typeInfo.bgColor
                    } ${alert.status === 'active' ? 'border-l-4 border-l-blue-500' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-2 md:p-3 rounded-lg border ${typeInfo.color}`}>
                          <TypeIcon className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityInfo.bgColor} ${severityInfo.textColor}`}>
                                {severityInfo.label} Severity
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(alert.status)}`}>
                                {alert.status === 'active' ? 'Active' : 'Expired'}
                              </span>
                              {affectsUser && (
                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">
                                  Affects Your Area
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-gray-600 mb-3 text-sm md:text-base">{alert.message}</p>
                          
                          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                              <span>{alert.areas.join(', ')}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 md:w-4 md:h-4" />
                              <span>{formatDateTime(alert.sentAt)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3 md:w-4 md:h-4" />
                              <span>By {alert.sentBy}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => openAlertDetails(alert)}
                        className="flex items-center gap-1 md:gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm ml-4"
                      >
                        <Eye className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">Details</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Alert Details Modal */}
      {showAlertModal && selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg ${getAlertTypeInfo(selectedAlert.type).color}`}>
                    <TypeIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedAlert.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {selectedAlert.sentBy} • {formatDateTime(selectedAlert.sentAt)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAlertModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Alert Message */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Alert Message</h4>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  {selectedAlert.message}
                </p>
              </div>

              {/* Affected Areas */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Affected Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedAlert.areas.map((area, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 rounded-full text-sm border ${
                        area.toLowerCase().includes(userLocation.toLowerCase())
                          ? 'bg-orange-100 text-orange-700 border-orange-300'
                          : 'bg-gray-100 text-gray-700 border-gray-300'
                      }`}
                    >
                      {area}
                      {area.toLowerCase().includes(userLocation.toLowerCase()) && (
                        <span className="ml-1">📍</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Safety Instructions */}
              {selectedAlert.instructions && selectedAlert.instructions.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Safety Instructions</h4>
                  <div className="space-y-2">
                    {selectedAlert.instructions.map((instruction, index) => (
                      <div key={index} className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <Shield className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-blue-800">{instruction}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Emergency Contacts */}
              {selectedAlert.emergencyContacts && selectedAlert.emergencyContacts.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Emergency Contacts</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedAlert.emergencyContacts.map((contact, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                        <div>
                          <p className="font-medium text-red-800 text-sm">{contact.name}</p>
                          <p className="text-red-600 text-sm">{contact.number}</p>
                        </div>
                        <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors">
                          Call
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Alert Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Alert Type</h4>
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${getAlertTypeInfo(selectedAlert.type).color}`}>
                      <TypeIcon className="w-4 h-4" />
                    </div>
                    <span className="text-gray-600">{getAlertTypeInfo(selectedAlert.type).label}</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Severity Level</h4>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getSeverityInfo(selectedAlert.severity).color}`}></div>
                    <span className="text-gray-600">{getSeverityInfo(selectedAlert.severity).label}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}