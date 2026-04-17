import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TerminalBox from '../components/TerminalBox';
import TypingAnimation from '../components/TypingAnimation';

function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ search: '', location: '', skills: '' });
  const [loading, setLoading] = useState(true);
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if (!loading) {
      setTimeout(() => setScanComplete(true), 500);
    }
  }, [loading]);

  const fetchJobs = async (filterParams = {}) => {
    setLoading(true);
    setScanComplete(false);
    try {
      const params = new URLSearchParams(filterParams).toString();
      const res = await fetch(`http://localhost:5000/api/jobs?${params}`);
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(filters);
  };

  const handleApply = async (jobId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    try {
      await fetch(`http://localhost:5000/api/applications/${jobId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('✓ Application submitted successfully!');
    } catch (error) {
      alert('✗ Error applying to job');
    }
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isJobseeker = user.role === 'jobseeker';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const JobCard = ({ job, index }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5 }}
      className="terminal-box group hover:box-glow-bright transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* CARD HEADER */}
      <div className="terminal-header">
        <div className="terminal-button red"></div>
        <div className="terminal-button yellow"></div>
        <div className="terminal-button green"></div>
        <span className="terminal-title flex-1">
          JOB_{String(index + 1).padStart(3, '0')}
        </span>
      </div>

      {/* JOB CONTENT */}
      <div className="space-y-3">
        {/* TITLE */}
        <motion.h3
          className="text-lg md:text-xl font-mono font-bold text-terminal-green-bright group-hover:text-glow-bright transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          {job.title}
        </motion.h3>

        {/* COMPANY */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-terminal-cyan">⬢</span>
          <span className="text-terminal-green-dim font-mono">{job.company}</span>
        </div>

        {/* LOCATION & SALARY */}
        <div className="flex flex-wrap gap-4 text-xs font-mono text-terminal-green-dim border-t border-terminal-green/10 pt-3">
          <div>
            <span className="text-terminal-cyan">📍</span> {job.location}
          </div>
          {job.salary && (
            <div>
              <span className="text-terminal-purple">₹</span> {job.salary}
            </div>
          )}
        </div>

        {/* SKILLS */}
        {job.skills && job.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {job.skills.slice(0, 5).map((skill, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.1 }}
                className="px-2 py-1 text-xs font-mono border border-terminal-green/30 text-terminal-cyan bg-terminal-green/5 hover:border-terminal-green hover:text-terminal-green transition-all duration-200 rounded-sm"
              >
                &lt;{skill}/&gt;
              </motion.span>
            ))}
            {job.skills.length > 5 && (
              <span className="px-2 py-1 text-xs font-mono text-terminal-green-dim">
                +{job.skills.length - 5} more
              </span>
            )}
          </div>
        )}

        {/* DESCRIPTION PREVIEW */}
        {job.description && (
          <p className="text-xs text-terminal-green-dim font-mono line-clamp-2 mt-3 p-2 bg-terminal-dark/50 border-l-2 border-terminal-cyan/30">
            {job.description}
          </p>
        )}

        {/* ACTION BUTTONS */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-terminal-green/10">
          {isJobseeker && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleApply(job._id)}
              className="flex-1 command-btn text-xs font-mono py-2"
            >
              [&gt;] APPLY
            </motion.button>
          )}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1"
          >
            <Link
              to={`/jobs/${job._id}`}
              className="block text-center px-3 py-2 text-xs font-mono border border-terminal-green-dim text-terminal-green-dim hover:border-terminal-green hover:text-terminal-green hover:bg-terminal-green/10 transition-all duration-200 rounded-sm"
            >
              [&gt;] DETAILS
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-terminal-black pt-20 px-4 md:px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* SEARCH FILTER BOX */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <TerminalBox title="JOB_SCANNER_v2.1" header>
            <form onSubmit={handleSearch} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <input
                  type="text"
                  name="search"
                  placeholder="KEYWORD"
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="terminal-input"
                />
                <input
                  type="text"
                  name="location"
                  placeholder="LOCATION"
                  value={filters.location}
                  onChange={handleFilterChange}
                  className="terminal-input"
                />
                <input
                  type="text"
                  name="skills"
                  placeholder="SKILLS"
                  value={filters.skills}
                  onChange={handleFilterChange}
                  className="terminal-input"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="command-btn font-mono text-sm"
                >
                  [&gt;] SCAN
                </motion.button>
              </div>
            </form>
          </TerminalBox>
        </motion.div>

        {/* STATUS MESSAGE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 text-sm font-mono"
        >
          {loading ? (
            <div className="text-terminal-cyan animate-pulse">
              <span className="text-terminal-green-dim">[*]</span> Scanning databases...
            </div>
          ) : scanComplete ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-terminal-green-bright text-glow-bright"
            >
              <span className="text-terminal-green">[✓]</span> Found {jobs.length} job entries
            </motion.div>
          ) : null}
        </motion.div>

        {/* JOBS GRID OR EMPTY STATE */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="terminal-box text-center py-16"
          >
            <motion.div
              animate={{ opacity: [0.5, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-terminal-green-bright text-xl font-mono"
            >
              ▓▒░ LOADING JOB MATRIX ░▒▓
            </motion.div>
            <div className="mt-4 text-terminal-green-dim text-sm">
              Accessing secure servers...
            </div>
          </motion.div>
        ) : jobs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="terminal-box text-center py-16"
          >
            <div className="text-terminal-purple text-lg font-mono mb-2">⚠ NO ENTRIES FOUND</div>
            <div className="text-terminal-green-dim text-sm mb-4">
              The job database returned zero matches for your query parameters.
            </div>
            <div className="text-terminal-cyan text-xs font-mono">
              Try adjusting your filters: keywords, location, or required skills
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {jobs.map((job, idx) => (
              <JobCard key={job._id} job={job} index={idx} />
            ))}
          </motion.div>
        )}

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-xs font-mono text-terminal-green-dim space-y-2"
        >
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
            <span>TRANSMISSION_COMPLETE</span>
            <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
          </div>
          <div className="text-terminal-purple">{new Date().toLocaleString()}</div>
        </motion.div>
      </div>
    </div>
  );
}

export default Jobs;