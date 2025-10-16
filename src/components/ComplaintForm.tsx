import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { useComplaint } from '../context/ComplaintContext';
import { generateComplaintId } from '../utils/complaintUtils';

const ComplaintForm: React.FC = () => {
  const navigate = useNavigate();
  const { addComplaint } = useComplaint();
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    evidence: null as File | null,
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const categories = [
    { value: 'LAB', label: 'Laboratory Equipment', color: 'bg-purple-100 text-purple-800' },
    { value: 'FACULTY', label: 'Faculty Issues', color: 'bg-orange-100 text-orange-800' },
    { value: 'INTERNET', label: 'Internet/WiFi', color: 'bg-cyan-100 text-cyan-800' },
    { value: 'LIBRARY', label: 'Library Systems', color: 'bg-green-100 text-green-800' },
    { value: 'HOSTEL', label: 'Hostel Maintenance', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'OTHER', label: 'Other Issues', color: 'bg-gray-100 text-gray-800' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.description.trim()) return;

    // File validation
    if (formData.evidence) {
      const allowedTypes = [
        'image/png', 'image/jpeg', 'image/jpg', 'application/pdf',
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      if (!allowedTypes.includes(formData.evidence.type)) {
        alert('Invalid file type. Only PNG, JPG, PDF, DOC, DOCX allowed.');
        return;
      }
      if (formData.evidence.size > 10 * 1024 * 1024) {
        alert('File size exceeds 10MB limit.');
        return;
      }
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const complaintId = generateComplaintId(formData.category);
    const complaint = {
      trackId: complaintId,
      category: formData.category,
      description: formData.description,
      status: 'Pending' as const,
      createdAt: new Date(),
      evidence: formData.evidence?.name || null,
    };
    addComplaint(complaint);
    setSubmittedId(complaintId);
    setFormData({ category: '', description: '', evidence: null });
    setIsSubmitting(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, evidence: file }));
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      // Reset the "Copied!" state after 2 seconds
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (submittedId) {
    const statusUrl = `${window.location.origin}/track?id=${submittedId}`;
    return (
      <div className="max-w-md mx-auto animate-fade-in">
        <button
          onClick={() => navigate("/home")}
          className="mb-4 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
        >
          ← Back
        </button>
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-center border border-slate-200 dark:border-slate-700">
          <div className="bg-green-100 rounded-full p-4 inline-block mb-4 shadow">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 mb-2 tracking-tight">
            Complaint Submitted Successfully!
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Your complaint has been registered. Please save your complaint ID for tracking.
          </p>
          <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 mb-6 border border-blue-100 dark:border-blue-900 shadow-sm">
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">Your Complaint ID:</p>
            <div className="flex items-center justify-between bg-white dark:bg-slate-900 rounded-lg p-3 border-2 border-blue-200 dark:border-blue-800">
              <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">
                {submittedId}
              </span>
              <button
                onClick={() => copyToClipboard(submittedId)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  isCopied 
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                    : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/40'
                }`}
                title="Copy to clipboard"
              >
                {isCopied ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">Copied!</span>
                  </>
                ) : (
                  <Copy className="h-5 w-5" />
                )}
              </button>
            </div>
            <div className="mt-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Track your complaint status here:</p>
              <a href={statusUrl} className="text-blue-600 dark:text-blue-400 underline break-all" target="_blank" rel="noopener noreferrer">{statusUrl}</a>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => setSubmittedId(null)}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 shadow transition-colors"
            >
              Submit Another Complaint
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              You will receive updates as your complaint is processed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-2">
        <button
          onClick={() => navigate("/home")}
          className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate('/track')}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow hover:from-green-700 hover:to-emerald-600 transition-colors"
        >
          Track Your Status
        </button>
      </div>
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-7 shadow-md">
          <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight drop-shadow">Submit a Complaint</h2>
          <p className="text-blue-100 text-base">
            Report issues anonymously and securely. Your identity is protected.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-7">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
              Complaint Category *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {categories.map((category) => (
                <label
                  key={category.value}
                  className="relative cursor-pointer group"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={formData.category === category.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-xl border-2 transition-all duration-200 shadow-sm backdrop-blur-md ${
                    formData.category === category.value
                      ? 'border-blue-500 bg-blue-100/70 dark:bg-blue-900/40 shadow-lg scale-105'
                      : 'border-slate-200 bg-slate-50/70 dark:bg-slate-800/40 group-hover:border-blue-300 group-hover:bg-blue-50/60 dark:group-hover:bg-slate-700/40'
                  }`}>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-2 ${category.color}`}>
                      {category.label}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
              Issue Description *
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the issue in detail (max 500 characters)..."
              maxLength={500}
              rows={5}
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors resize-none bg-white/70 dark:bg-slate-900/60 shadow"
            />
            <div className="mt-2 flex justify-between items-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Be specific and include relevant details
              </p>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {formData.description.length}/500
              </span>
            </div>
          </div>
{/* 
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
              Upload Evidence (Optional)
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-6 text-center hover:border-cyan-400 hover:bg-cyan-50/60 dark:hover:bg-slate-800/40 transition-colors backdrop-blur-md">
              <input
                type="file"
                id="evidence"
                onChange={handleFileUpload}
                accept="image/*,.pdf,.doc,.docx"
                className="hidden"
              />
              <label htmlFor="evidence" className="cursor-pointer">
                <Upload className="h-8 w-8 text-cyan-500 mx-auto mb-2" />
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
                  {formData.evidence ? formData.evidence.name : 'Click to upload files'}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  PNG, JPG, PDF, DOC up to 10MB
                </p>
              </label>
            </div>
          </div> */}

          <div className="bg-amber-50/80 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-700 rounded-xl p-4 shadow-sm backdrop-blur-md">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800 dark:text-amber-100">
                <p className="font-semibold mb-1">Privacy Notice</p>
                <p>
                  This complaint is completely anonymous. No personal information is collected or stored.
                  You will receive a unique ID to track your complaint status.
                </p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={!formData.category || !formData.description.trim() || isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:from-blue-700 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <span>Submit Complaint</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;