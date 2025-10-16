import React, { useState } from 'react';
import { Clock, AlertTriangle, CheckCircle, XCircle, Filter, ArrowUpCircle, LogOut } from 'lucide-react';
import { useComplaint } from '../context/ComplaintContext';
import ComplaintCard from './ComplaintCard';
import { logout } from '../utils/auth';

const AdminDashboard: React.FC = () => {
  const { complaints, updateComplaintStatus } = useComplaint();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const adminEmail = localStorage.getItem('userEmail') || 'Admin';

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    const statusMatch = filterStatus === 'all' || complaint.status === filterStatus;
    const categoryMatch = filterCategory === 'all' || complaint.category === filterCategory;
    return statusMatch && categoryMatch;
  });

  const statusCounts = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inReview: complaints.filter(c => c.status === 'In Review').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
    escalated: complaints.filter(c => c.status === 'Escalated').length,
  };

  const getOverdueComplaints = () => {
    const now = new Date();
    return complaints.filter(complaint => {
      const hoursSinceCreated = (now.getTime() - complaint.createdAt.getTime()) / (1000 * 60 * 60);
      return complaint.status === 'Pending' && hoursSinceCreated > 72;
    });
  };

  const overdueComplaints = getOverdueComplaints();

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-8 py-6">
          <h2 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h2>
          <p className="text-indigo-100">
            Manage and track all complaints across departments
          </p>
        </div>

        {/* Admin Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
              <span className="text-sm text-gray-500">({adminEmail})</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-slate-50 rounded-lg p-6 text-center">
              <div className="bg-slate-200 rounded-full p-3 inline-block mb-3">
                <div className="h-6 w-6 bg-slate-600 rounded"></div>
              </div>
              <p className="text-2xl font-bold text-slate-800">{statusCounts.total}</p>
              <p className="text-sm text-slate-600">Total Complaints</p>
            </div>
            
            <div className="bg-amber-50 rounded-lg p-6 text-center">
              <div className="bg-amber-100 rounded-full p-3 inline-block mb-3">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-amber-800">{statusCounts.pending}</p>
              <p className="text-sm text-amber-600">Pending</p>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 rounded-full p-3 inline-block mb-3">
                <AlertTriangle className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-800">{statusCounts.inReview}</p>
              <p className="text-sm text-blue-600">In Review</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <div className="bg-green-100 rounded-full p-3 inline-block mb-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-800">{statusCounts.resolved}</p>
              <p className="text-sm text-green-600">Resolved</p>
            </div>
            
            <div className="bg-red-50 rounded-lg p-6 text-center">
              <div className="bg-red-100 rounded-full p-3 inline-block mb-3">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-800">{statusCounts.escalated}</p>
              <p className="text-sm text-red-600">Escalated</p>
            </div>
          </div>

          {/* Overdue Alerts */}
          {/* {overdueComplaints.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <ArrowUpCircle className="h-6 w-6 text-red-600" />
                <h3 className="text-lg font-semibold text-red-800">
                  Urgent: {overdueComplaints.length} Complaint{overdueComplaints.length > 1 ? 's' : ''} Need Immediate Attention
                </h3>
              </div>
              <p className="text-red-700 mb-4">
                The following complaints have been pending for more than 72 hours and require immediate escalation:
              </p>
              <div className="space-y-2">
                {overdueComplaints.map(complaint => (
                  <div key={complaint.id} className="bg-white rounded-lg p-4 border border-red-200">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm font-bold text-red-700">
                        {complaint.id}
                      </span>
                      <button
                        onClick={() => updateComplaintStatus(complaint.id, 'Escalated')}
                        className="bg-red-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-700 transition-colors"
                      >
                        Escalate Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )} */}

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">Filters:</span>
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Review">In Review</option>
              <option value="Resolved">Resolved</option>
              <option value="Escalated">Escalated</option>
            </select>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Categories</option>
              <option value="LAB">Laboratory</option>
              <option value="FACULTY">Faculty</option>
              <option value="INTERNET">Internet/WiFi</option>
              <option value="LIBRARY">Library</option>
              <option value="HOSTEL">Hostel</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          {/* Complaints List */}
          <div className="space-y-4">
            {filteredComplaints.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-slate-100 rounded-full p-6 inline-block mb-4">
                  <CheckCircle className="h-12 w-12 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-600 mb-2">
                  No complaints found
                </h3>
                <p className="text-slate-500">
                  {filterStatus !== 'all' || filterCategory !== 'all' 
                    ? 'Try adjusting your filters to see more results.'
                    : 'No complaints have been submitted yet.'}
                </p>
              </div>
            ) : (
              filteredComplaints.map((complaint) => (
                <ComplaintCard
                  key={complaint.id}
                  complaint={complaint}
                  onStatusChange={updateComplaintStatus}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;