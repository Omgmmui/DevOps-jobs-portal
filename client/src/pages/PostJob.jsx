import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PostJob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    skills: '',
    salary: '',
    description: '',
    experience: '',
    type: 'Full-time',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          skills: formData.skills.split(',').map(s => s.trim()),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Failed to post job');
        return;
      }
      navigate('/jobs');
    } catch (err) {
      setError('An error occurred');
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="terminal-box">
          <div className="terminal-header">
            <div className="terminal-button red"></div>
            <div className="terminal-button yellow"></div>
            <div className="terminal-button green"></div>
            <span className="ml-2">post_job.sh --new</span>
          </div>

          <div className="text-terminal-green-dim text-sm mb-4 font-mono">
            &gt; INITIALIZING JOB POSTING MODULE...
          </div>

          {error && (
            <div className="mb-4 p-2 border border-red-500 text-red-500 font-mono text-sm">
              ERROR: {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; JOB_TITLE:
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                  placeholder="Senior DevOps Engineer"
                  required
                />
              </div>
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; COMPANY:
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                  placeholder="Tech Corp"
                  required
                />
              </div>
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; LOCATION:
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                  placeholder="Bangalore"
                  required
                />
              </div>
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; SALARY:
                </label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                  placeholder="10-15 LPA"
                />
              </div>
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; EXPERIENCE:
                </label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                  placeholder="3-5 years"
                />
              </div>
              <div>
                <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                  &gt; JOB_TYPE:
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-3 py-2 font-mono text-sm"
                >
                  <option value="Full-time">FULL_TIME</option>
                  <option value="Part-time">PART_TIME</option>
                  <option value="Internship">INTERNSHIP</option>
                  <option value="Contract">CONTRACT</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                &gt; SKILLS (comma separated):
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                className="w-full px-3 py-2 font-mono text-sm"
                placeholder="AWS, Docker, Kubernetes"
                required
              />
            </div>

            <div className="mt-4">
              <label className="block text-terminal-green-dim text-sm mb-2 font-mono">
                &gt; DESCRIPTION:
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-3 py-2 font-mono text-sm h-32 resize-none"
                placeholder="Job description..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-2 border border-terminal-green text-terminal-green hover:bg-terminal-green hover:text-black font-mono transition-all"
            >
              [&gt;] POST_JOB
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PostJob;