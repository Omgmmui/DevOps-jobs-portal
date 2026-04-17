import { useState, useEffect } from 'react';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/applications/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-500';
      case 'accepted':
        return 'text-green-500';
      case 'rejected':
        return 'text-red-500';
      default:
        return 'text-terminal-green-dim';
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="terminal-box mb-6">
          <div className="terminal-header">
            <div className="terminal-button red"></div>
            <div className="terminal-button yellow"></div>
            <div className="terminal-button green"></div>
            <span className="ml-2">application_tracker.sh</span>
          </div>
          
          <div className="text-terminal-green-dim text-sm font-mono">
            &gt; LOADING APPLICATION RECORDS...
          </div>
        </div>

        {loading ? (
          <div className="terminal-box text-center py-12">
            <div className="text-terminal-green animate-pulse">SCANNING...</div>
          </div>
        ) : applications.length === 0 ? (
          <div className="terminal-box text-center py-12">
            <div className="text-terminal-green-dim">// No applications found</div>
            <div className="text-sm text-terminal-green-dim mt-2">Browse jobs and submit applications</div>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="terminal-box">
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-mono text-terminal-green mb-1">
                      {app.jobId?.title || 'Job'}
                    </h3>
                    <div className="text-sm text-terminal-green-dim">
                      <span className="text-terminal-green">&gt;</span> {app.jobId?.company}
                    </div>
                    <div className="text-xs text-terminal-green-dim mt-2">
                      {app.jobId?.location}
                      {app.jobId?.salary && <span className="ml-3">SALARY: {app.jobId.salary}</span>}
                    </div>
                  </div>
                  <div className={`font-mono text-sm ${getStatusColor(app.status)}`}>
                    [{app.status.toUpperCase()}]
                  </div>
                </div>
                <div className="text-xs text-terminal-green-dim mt-3 border-t border-terminal-green-dim pt-2">
                  APPLIED: {new Date(app.createdAt).toISOString().split('T')[0]}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center text-xs text-terminal-green-dim font-mono">
          <div>END OF APPLICATION LOG</div>
          <div className="mt-1">_</div>
        </div>
      </div>
    </div>
  );
}

export default MyApplications;