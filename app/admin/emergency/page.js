// ============================================
// FILE: app/admin/emergency/page.js
// ============================================

'use client';

import React, { useState } from 'react';
import AdminHeader from '@/components/admin/admin-header';
import { 
  Plus, 
  Send,
  Bell, 
  AlertTriangle,
  CloudRain,
  AlertCircle,
  Megaphone,
  Clock,
  MapPin,
  Users,
  Eye,
  XCircle
} from 'lucide-react';

export default function EmergencyAlertsPage() {
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'Heavy Rainfall Warning',
      message: 'Heavy rainfall expected in metropolitan area. Avoid low-lying areas.',
      type: 'rainfall',
      severity: 'high',
      status: 'active',
      areas: ['Central District', 'Eastern Suburbs'],
      sentAt: '2025-11-20 14:30',
      sentBy: 'Meteorological Dept'
    },
    {
      id: 2,
      title: 'Earthquake Safety Alert',
      message: 'Minor tremors felt. Follow safety protocols.',
      type: 'earthquake',
      severity: 'medium',
      status: 'active',
      areas: ['Entire City'],
      sentAt: '2025-11-19 09:15',
      sentBy: 'Disaster Management'
    },
    {
      id: 3,
      title: 'Water Supply Interruption',
      message: 'Emergency repair work. Water supply affected in western areas.',
      type: 'utility',
      severity: 'medium',
      status: 'active',
      areas: ['Western Sector'],
      sentAt: '2025-11-20 08:00',
      sentBy: 'Water Department'
    },
    {
      id: 4,
      title: 'Traffic Diversion',
      message: 'Republic Day parade rehearsal. Traffic diverted in central areas.',
      type: 'announcement',
      severity: 'low',
      status: 'expired',
      areas: ['City Center'],
      sentAt: '2025-11-18 07:00',
      sentBy: 'Traffic Police'
    },
    {
      id: 5,
      title: 'Cyclone Precaution',
      message: 'Heavy winds expected. Secure outdoor objects.',
      type: 'cyclone',
      severity: 'high',
      status: 'expired',
      areas: ['Coastal Areas'],
      sentAt: '2025-11-15 16:45',
      sentBy: 'Disaster Management'
    }
  ]);

  const [newAlert, setNewAlert] = useState({
    title: '',
    message: '',
    type: 'announcement',
    severity: 'medium',
    areas: ''
  });

  // Get alert type icon and color
  const getAlertTypeInfo = (type) => {
    switch(type) {
      case 'rainfall':
        return { icon: CloudRain, color: 'bg-blue-100 text-blue-700', label: 'Rainfall' };
      case 'earthquake':
        return { icon: AlertTriangle, color: 'bg-orange-100 text-orange-700', label: 'Earthquake' };
      case 'cyclone':
        return { icon: AlertCircle, color: 'bg-red-100 text-red-700', label: 'Cyclone' };
      case 'utility':
        return { icon: Megaphone, color: 'bg-indigo-100 text-indigo-700', label: 'Utility' };
      case 'announcement':
        return { icon: Bell, color: 'bg-gray-100 text-gray-700', label: 'Announcement' };
      default:
        return { icon: Bell, color: 'bg-gray-100 text-gray-700', label: 'Alert' };
    }
  };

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
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700';
  };

  // Format date and time
  const formatDateTime = (dateTimeStr) => {
    const date = new Date(dateTimeStr);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Handle send alert
  const handleSendAlert = () => {
    if (!newAlert.title || !newAlert.message) {
      alert('Please fill title and message');
      return;
    }

    const alert = {
      id: alerts.length + 1,
      ...newAlert,
      status: 'active',
      sentBy: 'Admin',
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      areas: newAlert.areas ? newAlert.areas.split(',').map(area => area.trim()) : ['All Areas']
    };

    setAlerts([alert, ...alerts]);
    setShowCreateAlert(false);
    setNewAlert({
      title: '',
      message: '',
      type: 'announcement',
      severity: 'medium',
      areas: ''
    });

    alert('Emergency alert sent successfully!');
  };

  // Handle close alert
  const handleCloseAlert = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'expired' } : alert
    ));
  };

  const activeAlerts = alerts.filter(alert => alert.status === 'active').length;

  return (
    <>
      <AdminHeader title="Emergency Alerts" />
      <div className="pt-16">
        <div className="w-full p-8">
          
          {/* Header Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Emergency Alerts</h1>
              <p className="text-gray-600">Send alerts and view notification history</p>
            </div>
            <button
              onClick={() => setShowCreateAlert(true)}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Send New Alert
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{alerts.length}</p>
                  <p className="text-sm text-gray-600">Total Alerts</p>
                </div>
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Bell className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{activeAlerts}</p>
                  <p className="text-sm text-gray-600">Active Alerts</p>
                </div>
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">
                    {alerts.filter(a => a.severity === 'high').length}
                  </p>
                  <p className="text-sm text-gray-600">High Severity</p>
                </div>
                <div className="bg-red-500 w-12 h-12 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Alerts List */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Alert History</h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {alerts.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p>No alerts sent yet</p>
                </div>
              ) : (
                alerts.map(alert => {
                  const TypeIcon = getAlertTypeInfo(alert.type).icon;
                  
                  return (
                    <div key={alert.id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`p-3 rounded-lg ${getAlertTypeInfo(alert.type).color}`}>
                            <TypeIcon className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 ${getSeverityColor(alert.severity)} rounded-full`}></div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                                  {alert.status === 'active' ? 'Active' : 'Expired'}
                                </span>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 mb-3">{alert.message}</p>
                            
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{alert.areas.join(', ')}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{formatDateTime(alert.sentAt)}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                <span>By {alert.sentBy}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {alert.status === 'active' && (
                          <button
                            onClick={() => handleCloseAlert(alert.id)}
                            className="flex items-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
                          >
                            <XCircle className="w-4 h-4" />
                            Close
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Send Alert Modal */}
      {showCreateAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Send Emergency Alert</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Alert Title *</label>
                <input
                  type="text"
                  value={newAlert.title}
                  onChange={(e) => setNewAlert({...newAlert, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter alert title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea
                  value={newAlert.message}
                  onChange={(e) => setNewAlert({...newAlert, message: e.target.value})}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter alert message for citizens"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alert Type</label>
                  <select
                    value={newAlert.type}
                    onChange={(e) => setNewAlert({...newAlert, type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="announcement">Announcement</option>
                    <option value="rainfall">Rainfall</option>
                    <option value="earthquake">Earthquake</option>
                    <option value="cyclone">Cyclone</option>
                    <option value="utility">Utility</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                  <select
                    value={newAlert.severity}
                    onChange={(e) => setNewAlert({...newAlert, severity: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Affected Areas</label>
                <input
                  type="text"
                  value={newAlert.areas}
                  onChange={(e) => setNewAlert({...newAlert, areas: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter areas (comma separated)"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty for all areas</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCreateAlert(false)}
                className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendAlert}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}