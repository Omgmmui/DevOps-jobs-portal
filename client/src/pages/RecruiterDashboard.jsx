import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function RecruiterDashboard() {
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const [statsRes, jobsRes] = await Promise.all([
        fetch('http://localhost:5000/api/applications/stats', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('http://localhost:5000/api/jobs/my-jobs', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const statsData = await statsRes.json();
      const jobsData = await jobsRes.json();
      setStats(statsData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Recruiter Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <p className="text-gray-500 text-sm">Total Jobs</p>
          <p className="text-2xl font-bold">{stats?.totalJobs || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <p className="text-gray-500 text-sm">Total Applications</p>
          <p className="text-2xl font-bold">{stats?.totalApplications || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats?.pending || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <p className="text-gray-500 text-sm">Accepted</p>
          <p className="text-2xl font-bold text-green-600">{stats?.accepted || 0}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">My Posted Jobs</h3>
        <Link to="/post-job" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Post New Job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs posted yet</p>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

function JobCard({ job }) {
  const [applicants, setApplicants] = useState([]);
  const [showApplicants, setShowApplicants] = useState(false);

  useEffect(() => {
    if (showApplicants) {
      fetchApplicants();
    }
  }, [showApplicants]);

  const fetchApplicants = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/applications/job/${job._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplicants(data);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  const updateStatus = async (appId, status) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:5000/api/applications/${appId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      fetchApplicants();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'accepted':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="text-lg font-semibold">{job.title}</h4>
          <p className="text-gray-600">{job.company}</p>
          <p className="text-sm text-gray-500 mt-1">
            {job.location} • {job.salary || 'Not specified'}
          </p>
        </div>
        <button
          onClick={() => setShowApplicants(!showApplicants)}
          className="text-blue-600 hover:underline"
        >
          {showApplicants ? 'Hide' : 'View'} Applicants ({job.applicationsCount || 0})
        </button>
      </div>

      {showApplicants && (
        <div className="mt-4 pt-4 border-t">
          {applicants.length === 0 ? (
            <p className="text-gray-500">No applicants yet</p>
          ) : (
            <div className="space-y-3">
              {applicants.map((app) => (
                <div key={app._id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{app.userId?.name}</p>
                    <p className="text-sm text-gray-500">{app.userId?.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${getStatusColor(app.status)}`}
                    >
                      {app.status}
                    </span>
                    {app.status === 'pending' && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => updateStatus(app._id, 'accepted')}
                          className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(app._id, 'rejected')}
                          className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;