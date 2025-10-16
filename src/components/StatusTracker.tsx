import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Clock, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { useComplaint } from '../context/ComplaintContext';

const StatusTracker: React.FC = () => {
  const navigate = useNavigate();
  const { complaints } = useComplaint();
  const [searchId, setSearchId] = useState('');
  const [foundComplaint, setFoundComplaint] = useState<any>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    const complaint = complaints.find(c => c.trackId === searchId.toUpperCase().trim());
    if (complaint) {
      setFoundComplaint(complaint);
      setNotFound(false);
    } else {
      setFoundComplaint(null);
      setNotFound(true);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Clock className="h-6 w-6 text-amber-600" />;
      case 'In Review':
        return <AlertTriangle className="h-6 w-6 text-blue-600" />;
      case 'Resolved':
        return <CheckCircle className="h-6 w-6 text-green-600" />;
      case 'Escalated':
        return <XCircle className="h-6 w-6 text-red-600" />;
      case 'Unnecessary':
        return <XCircle className="h-6 w-6 text-gray-600" />;
      default:
        return <Clock className="h-6 w-6 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'In Review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Escalated':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Unnecessary':
        return 'bg-gray-200 text-gray-800 border-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'LAB':
        return 'bg-purple-100 text-purple-800';
      case 'FACULTY':
        return 'bg-orange-100 text-orange-800';
      case 'INTERNET':
        return 'bg-cyan-100 text-cyan-800';
      case 'LIBRARY':
        return 'bg-green-100 text-green-800';
      case 'HOSTEL':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTimeElapsed = (createdAt: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - createdAt.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else {
      return 'Less than an hour ago';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate("/complaint")}
        className="mb-4 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
      >
        ← Back
      </button>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 px-8 py-6">
          <h2 className="text-2xl font-bold text-white mb-2">Track Your Complaint</h2>
          <p className="text-green-100">
            Enter your complaint ID to check the current status
          </p>
        </div>
        
        <div className="p-8">
          <div className="flex space-x-4 mb-8">
            <div className="flex-1">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter your complaint ID (e.g., LAB-2025-KIET-0043)"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-slate-900 dark:text-white placeholder:text-slate-400"
                style={{ WebkitTextFillColor: 'currentColor' }}
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </button>
          </div>

          {notFound && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <XCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                Complaint Not Found
              </h3>
              <p className="text-red-600">
                Please check your complaint ID and try again. Make sure you've entered it correctly.
              </p>
            </div>
          )}

          {foundComplaint && (
            <div className="space-y-6">
              <div className="bg-slate-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-800">
                    Complaint Details
                  </h3>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(foundComplaint.status)}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(foundComplaint.status)}`}>
                      {foundComplaint.status}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Complaint ID</p>
                    <p className="font-mono text-lg font-bold text-blue-600">
                      {foundComplaint.id}
                    </p>
                  </div>
                  {foundComplaint.status === 'Unnecessary' && (
                    <div className="md:col-span-2">
                      <p className="text-sm font-bold text-red-700">This complaint has been marked as unnecessary by the admin.</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Category</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(foundComplaint.category)}`}>
                      {foundComplaint.category}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Submitted</p>
                    <p className="text-slate-800">
                      {getTimeElapsed(foundComplaint.createdAt)}
                    </p>
                  </div>
                  {/* Evidence field removed as requested */}
                </div>
                
                <div>
                  <p className="text-sm text-slate-600 mb-2">Description</p>
                  <p className="text-slate-800 bg-white rounded-lg p-4 border">
                    {foundComplaint.description}
                  </p>
                </div>
                {foundComplaint.comments && foundComplaint.comments.length > 0 && (
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-blue-700 mb-2">Admin Comments / Remarks:</p>
                    <ul className="space-y-2">
                      {foundComplaint.comments.map((c: string, idx: number) => (
                        <li key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-blue-900">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-semibold text-blue-800 mb-3">Status Timeline</h4>
                <div className="space-y-3">
                  {foundComplaint.statusHistory && foundComplaint.statusHistory.map((entry: { status: string; time: Date }, idx: number) => {
                    let label = '';
                    if (entry.status === 'Pending') label = 'Complaint Submitted';
                    else if (entry.status === 'In Review') label = 'Under Reviewing';
                    else if (entry.status === 'Resolved') label = 'Complaint Reviewed';
                    else if (entry.status === 'Escalated') label = 'Escalated';
                    else if (entry.status === 'Unnecessary') label = 'Marked Unnecessary';
                    else label = entry.status;
                    return (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className={`rounded-full p-1 ${
                          entry.status === 'Pending' ? 'bg-green-500' :
                          entry.status === 'In Review' ? 'bg-blue-500' :
                          entry.status === 'Resolved' ? 'bg-green-700' :
                          entry.status === 'Escalated' ? 'bg-red-500' :
                          entry.status === 'Unnecessary' ? 'bg-gray-500' : 'bg-slate-400'
                        }`}>
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{label}</p>
                          <p className="text-sm text-slate-600">{new Date(entry.time).toLocaleString()}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusTracker;