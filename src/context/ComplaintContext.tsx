import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../utils/auth';

// --- TYPESCRIPT INTERFACES (UPDATED) ---
export type ComplaintStatus = 'Pending' | 'In Review' | 'Resolved' | 'Escalated' | 'Unnecessary';

export interface Complaint {
  evidence: any;
  id: string; // MongoDB's internal _id
  trackId: string; // The new, client-generated tracking ID
  category: string;
  description: string;
  status: ComplaintStatus;
  createdAt: Date;
  comments?: string[];
  statusHistory?: { status: string; time: Date }[];
}

// Payload now includes the required 'trackId'
export type NewComplaintPayload = Pick<Complaint, 'trackId' | 'category' | 'description'>;

// API response type also includes 'trackId'
export type ApiComplaint = Omit<Complaint, 'createdAt' | 'statusHistory'> & {
  createdAt: string;
  statusHistory?: { status: string; time: string }[];
};

interface ComplaintContextType {
  complaints: Complaint[];
  loading: boolean;
  error: string | null;
  addComplaint: (complaintData: NewComplaintPayload) => Promise<Complaint | undefined>;
  updateComplaintStatus: (id: string, status: Complaint['status'], comment?: string) => Promise<void>;
}

// --- CONTEXT CREATION ---
const ComplaintContext = createContext<ComplaintContextType | undefined>(undefined);

// --- HELPER FUNCTION ---
const transformApiComplaint = (apiComplaint: ApiComplaint): Complaint => {
  return {
    ...apiComplaint,
    createdAt: new Date(apiComplaint.createdAt),
    statusHistory: apiComplaint.statusHistory?.map(h => ({
      ...h,
      time: new Date(h.time),
    })),
  };
};

// --- PROVIDER COMPONENT (UPDATED) ---
export const ComplaintProvider = ({ children }: { children: ReactNode }) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all complaints from the backend on component mount
  useEffect(() => {
    const fetchComplaints = async () => {
      setLoading(true);
      try {
        const res = await api.get<{ data: ApiComplaint[] }>('/api/complaints');
        const transformedData = res.data.data.map(transformApiComplaint);
        setComplaints(transformedData);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch complaints:', err);
        setError('Failed to fetch complaints. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  // Add a new complaint (UPDATED to return the new complaint)
  const addComplaint = async (complaintData: NewComplaintPayload): Promise<Complaint | undefined> => {
    setLoading(true);
    try {
      const res = await api.post<{ data: ApiComplaint }>('/api/complaints', complaintData);
      const newComplaint = transformApiComplaint(res.data.data);
      setComplaints(prev => [newComplaint, ...prev]);
      setError(null);
      return newComplaint;
    } catch (err) {
      console.error('Failed to add complaint:', err);
      setError('Failed to add complaint. Please try again later.');
      return undefined;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing complaint's status
  const updateComplaintStatus = async (id: string, status: Complaint['status'], comment?: string) => {
    setLoading(true);
    try {
      const res = await api.patch<{ data: ApiComplaint }>(`/api/complaints/${id}/status`, {
        status,
        comment,
      });
      const updatedComplaint = transformApiComplaint(res.data.data);
      setComplaints(prev => prev.map(c => (c.id === id ? updatedComplaint : c)));
      setError(null);
    } catch (err) {
      console.error('Failed to update complaint status:', err);
      setError('Failed to update complaint status. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const contextValue: ComplaintContextType = {
    complaints,
    loading,
    error,
    addComplaint,
    updateComplaintStatus,
  };

  return (
    <ComplaintContext.Provider value={contextValue}>
      {children}
    </ComplaintContext.Provider>
  );
};

// --- CUSTOM HOOK ---
export const useComplaint = () => {
  const context = useContext(ComplaintContext);
  if (context === undefined) {
    throw new Error('useComplaint must be used within a ComplaintProvider');
  }
  return context;
};