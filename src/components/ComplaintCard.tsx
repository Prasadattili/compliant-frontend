import React, { useState } from 'react';
import { Clock, CheckCircle, AlertTriangle, XCircle, Calendar, Tag, Paperclip } from 'lucide-react';
import type { Complaint } from '../context/ComplaintContext';

interface ComplaintCardProps {
  complaint: Complaint;
  onStatusChange: (id: string, status: Complaint['status'], comment?: string) => void;
}

const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint, onStatusChange }) => {
  const [showComment, setShowComment] = useState(false);
  const [comment, setComment] = useState('');
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Clock className="h-5 w-5 text-amber-600" />;
      case 'In Review':
        return <AlertTriangle className="h-5 w-5 text-blue-600" />;
      case 'Resolved':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Escalated':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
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

  const isOverdue = () => {
    const now = new Date();
    const hoursSinceCreated = (now.getTime() - complaint.createdAt.getTime()) / (1000 * 60 * 60);
    return complaint.status === 'Pending' && hoursSinceCreated > 72;
  };

  return (
    <div className={`bg-white rounded-lg border-2 p-6 transition-all duration-200 hover:shadow-md ${
      isOverdue() ? 'border-red-200 bg-red-50' : 'border-slate-200'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-lg font-bold text-slate-800">
              {complaint.id}
            </span>
            {isOverdue() && (
              <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                OVERDUE
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-4 mb-3">
            <div className="flex items-center space-x-2">
              <Tag className="h-4 w-4 text-slate-500" />
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(complaint.category)}`}>
                {complaint.category}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-slate-500" />
              <span className="text-sm text-slate-600">
                {getTimeElapsed(complaint.createdAt)}
              </span>
            </div>
            
            {complaint.evidence && (
              <div className="flex items-center space-x-2">
                <Paperclip className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-slate-600">Evidence attached</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {getStatusIcon(complaint.status)}
          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(complaint.status)}`}>
            {complaint.status}
          </span>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-slate-700 leading-relaxed">
          {complaint.description}
        </p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">
          Submitted: {complaint.createdAt.toLocaleString()}
        </div>
        
        <div className="flex space-x-2">
          {complaint.status === 'Pending' && (
            <button
              onClick={() => onStatusChange(complaint.id, 'In Review')}
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Start Review
            </button>
          )}
          
          {complaint.status === 'In Review' && (
            <>
              <button
                onClick={() => onStatusChange(complaint.id, 'Resolved')}
                className="bg-green-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Mark Resolved
              </button>
            </>
          )}
          
          {(complaint.status === 'Pending' || complaint.status === 'In Review') && (
            <>
              <button
                onClick={() => setShowComment(!showComment)}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                {showComment ? 'Cancel' : 'Add Comment'}
              </button>
              {showComment && (
                <div className="mt-2 flex flex-col gap-2">
                  <textarea
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Write your comment or remark..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    rows={2}
                  />
                  <button
                    onClick={() => {
                      onStatusChange(complaint.id, complaint.status, comment);
                      setComment('');
                      setShowComment(false);
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    Submit Comment
                  </button>
                </div>
              )}
              <button
                onClick={() => onStatusChange(complaint.id, 'Unnecessary')}
                className="bg-red-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-700 transition-colors ml-2"
              >
                Mark as Unnecessary
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;