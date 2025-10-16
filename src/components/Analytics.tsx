import React from 'react';
import { BarChart3, TrendingUp, Users, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useComplaint } from '../context/ComplaintContext';

const Analytics: React.FC = () => {
  const { complaints } = useComplaint();

  const categoryStats = complaints.reduce((acc, complaint) => {
    acc[complaint.category] = (acc[complaint.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusStats = complaints.reduce((acc, complaint) => {
    acc[complaint.status] = (acc[complaint.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getResolutionRate = () => {
    const resolved = complaints.filter(c => c.status === 'Resolved').length;
    return complaints.length > 0 ? ((resolved / complaints.length) * 100).toFixed(1) : '0';
  };

  const getAverageResolutionTime = () => {
    const resolvedComplaints = complaints.filter(c => c.status === 'Resolved');
    if (resolvedComplaints.length === 0) return 'N/A';
    
    const totalHours = resolvedComplaints.reduce((acc, complaint) => {
      const now = new Date();
      const hours = (now.getTime() - complaint.createdAt.getTime()) / (1000 * 60 * 60);
      return acc + hours;
    }, 0);
    
    const avgHours = totalHours / resolvedComplaints.length;
    return avgHours < 24 ? `${avgHours.toFixed(1)}h` : `${(avgHours / 24).toFixed(1)}d`;
  };

  const getOverdueCount = () => {
    const now = new Date();
    return complaints.filter(complaint => {
      const hoursSinceCreated = (now.getTime() - complaint.createdAt.getTime()) / (1000 * 60 * 60);
      return complaint.status === 'Pending' && hoursSinceCreated > 72;
    }).length;
  };

  const categoryColors = {
    LAB: { bg: 'bg-purple-500', light: 'bg-purple-100' },
    FACULTY: { bg: 'bg-orange-500', light: 'bg-orange-100' },
    INTERNET: { bg: 'bg-cyan-500', light: 'bg-cyan-100' },
    LIBRARY: { bg: 'bg-green-500', light: 'bg-green-100' },
    HOSTEL: { bg: 'bg-yellow-500', light: 'bg-yellow-100' },
    OTHER: { bg: 'bg-gray-500', light: 'bg-gray-100' },
  };

  const maxCount = Math.max(...Object.values(categoryStats), 1);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-8 py-6">
          <h2 className="text-2xl font-bold text-white mb-2">Analytics Dashboard</h2>
          <p className="text-emerald-100">
            Insights and trends from complaint data
          </p>
        </div>

        <div className="p-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 rounded-full p-3 inline-block mb-3">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-800">{complaints.length}</p>
              <p className="text-sm text-blue-600">Total Complaints</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <div className="bg-green-100 rounded-full p-3 inline-block mb-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-800">{getResolutionRate()}%</p>
              <p className="text-sm text-green-600">Resolution Rate</p>
            </div>
            
            <div className="bg-amber-50 rounded-lg p-6 text-center">
              <div className="bg-amber-100 rounded-full p-3 inline-block mb-3">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-amber-800">{getAverageResolutionTime()}</p>
              <p className="text-sm text-amber-600">Avg Resolution Time</p>
            </div>
            
            <div className="bg-red-50 rounded-lg p-6 text-center">
              <div className="bg-red-100 rounded-full p-3 inline-block mb-3">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-800">{getOverdueCount()}</p>
              <p className="text-sm text-red-600">Overdue Complaints</p>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Category Distribution */}
            <div className="bg-slate-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-6">
                <BarChart3 className="h-6 w-6 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-800">Complaints by Category</h3>
              </div>
              
              <div className="space-y-4">
                {Object.entries(categoryStats).map(([category, count]) => {
                  const percentage = ((count / complaints.length) * 100).toFixed(1);
                  const barWidth = (count / maxCount) * 100;
                  const colors = categoryColors[category as keyof typeof categoryColors] || categoryColors.OTHER;
                  
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-700">{category}</span>
                        <span className="text-sm text-slate-600">{count} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${colors.bg} transition-all duration-500`}
                          style={{ width: `${barWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status Distribution */}
            <div className="bg-slate-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-6">
                <TrendingUp className="h-6 w-6 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-800">Status Distribution</h3>
              </div>
              
              <div className="space-y-4">
                {Object.entries(statusStats).map(([status, count]) => {
                  const percentage = ((count / complaints.length) * 100).toFixed(1);
                  const barWidth = (count / Math.max(...Object.values(statusStats), 1)) * 100;
                  
                  const getStatusColor = (status: string) => {
                    switch (status) {
                      case 'Pending': return 'bg-amber-500';
                      case 'In Review': return 'bg-blue-500';
                      case 'Resolved': return 'bg-green-500';
                      case 'Escalated': return 'bg-red-500';
                      default: return 'bg-gray-500';
                    }
                  };
                  
                  return (
                    <div key={status} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-700">{status}</span>
                        <span className="text-sm text-slate-600">{count} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${getStatusColor(status)} transition-all duration-500`}
                          style={{ width: `${barWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Performance Insights */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Performance Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-slate-700 mb-2">Most Common Issues</h4>
                <div className="space-y-2">
                  {Object.entries(categoryStats)
                    .sort(([,a], [,b]) => b - a)
                    .slice(0,3)
                    .map(([category, count]) => (
                      <div key={category} className="flex justify-between items-center text-sm">
                        <span className="text-slate-600">{category}</span>
                        <span className="font-medium text-slate-800">{count} complaints</span>
                      </div>
                    ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-700 mb-2">System Health</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Response Time</span>
                    <span className={`font-medium ${getOverdueCount() === 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {getOverdueCount() === 0 ? 'Excellent' : 'Needs Attention'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Escalation Rate</span>
                    <span className="font-medium text-slate-800">
                      {((statusStats.Escalated || 0) / complaints.length * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Active Complaints</span>
                    <span className="font-medium text-slate-800">
                      {((statusStats.Pending || 0) + (statusStats['In Review'] || 0))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;