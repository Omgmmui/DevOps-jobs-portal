import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TerminalBox from '../components/TerminalBox';
import TypingAnimation from '../components/TypingAnimation';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'jobseeker',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setRegistered(true);
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setError('Network error occurred');
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const RoleOption = ({ value, label, icon }) => (
    <motion.label
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-3 p-3 border border-terminal-green/30 rounded-sm cursor-pointer hover:border-terminal-green hover:bg-terminal-green/10 transition-all"
    >
      <input
        type="radio"
        name="role"
        value={value}
        checked={formData.role === value}
        onChange={handleChange}
        className="w-4 h-4 accent-terminal-green cursor-pointer"
      />
      <span className="text-xl">{icon}</span>
      <span className="text-terminal-green text-sm font-mono uppercase tracking-widest">
        {label}
      </span>
    </motion.label>
  );

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <TerminalBox title="USER_REGISTRATION_SYSTEM" header className="space-y-6">
          {/* STATUS MESSAGE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-terminal-green-dim text-xs md:text-sm font-mono"
          >
            <TypingAnimation
              texts={['> Initializing user registration...', '> Preparing profile creation...']}
              speed={20}
              delayBetweenTexts={3000}
            />
          </motion.div>

          {/* ERROR DISPLAY */}
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 border border-red-500/50 bg-red-500/10 text-red-400 font-mono text-xs md:text-sm rounded-sm"
            >
              <span className="text-red-600">✗ ERROR: </span>
              {error}
            </motion.div>
          )}

          {/* SUCCESS MESSAGE */}
          {registered && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 border border-terminal-green/50 bg-terminal-green/10 text-terminal-green font-mono text-xs md:text-sm rounded-sm"
            >
              <span className="text-terminal-green">✓ ACCOUNT CREATED: </span>
              Welcome aboard! Redirecting...
            </motion.div>
          )}

          {/* REGISTRATION FORM */}
          {!registered && (
            <motion.form
              onSubmit={handleSubmit}
              variants={containerVariants}
              className="space-y-4"
            >
              {/* NAME FIELD */}
              <motion.div variants={containerVariants} className="space-y-2">
                <label className="block text-terminal-cyan text-xs md:text-sm font-mono tracking-widest uppercase">
                  &gt; Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="terminal-input w-full"
                  placeholder="John Developer"
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* EMAIL FIELD */}
              <motion.div variants={containerVariants} className="space-y-2">
                <label className="block text-terminal-cyan text-xs md:text-sm font-mono tracking-widest uppercase">
                  &gt; Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="terminal-input w-full"
                  placeholder="john@company.com"
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* PASSWORD FIELD */}
              <motion.div variants={containerVariants} className="space-y-2">
                <label className="block text-terminal-cyan text-xs md:text-sm font-mono tracking-widest uppercase">
                  &gt; Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="terminal-input w-full"
                  placeholder="••••••••••••"
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* ROLE SELECTION */}
              <motion.div variants={containerVariants} className="space-y-3">
                <label className="block text-terminal-cyan text-xs md:text-sm font-mono tracking-widest uppercase">
                  &gt; Account Type
                </label>
                <div className="space-y-2">
                  <RoleOption
                    value="jobseeker"
                    label="Job Seeker"
                    icon="💼"
                  />
                  <RoleOption
                    value="recruiter"
                    label="Recruiter"
                    icon="🎯"
                  />
                </div>
              </motion.div>

              {/* SUBMIT BUTTON */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="command-btn w-full py-3 text-sm md:text-base font-bold uppercase tracking-widest"
              >
                {loading ? (
                  <span className="animate-pulse">[⟳] Creating Account...</span>
                ) : (
                  <span>[&gt;] Execute Registration</span>
                )}
              </motion.button>
            </motion.form>
          )}
        </TerminalBox>

        {/* FOOTER LINK */}
        {!registered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-xs md:text-sm font-mono text-terminal-green-dim space-y-2"
          >
            <div>
              <span>// Already have an account? </span>
              <Link
                to="/login"
                className="text-terminal-cyan hover:text-terminal-green transition-all duration-300"
              >
                [LOGIN_HERE]
              </Link>
            </div>
            <div className="text-terminal-purple text-xs">
              // Your data is encrypted and secure
            </div>
          </motion.div>
        )}

        {/* TECHNICAL INFO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 p-3 border border-terminal-green/20 bg-terminal-dark/50 rounded-sm text-xs font-mono text-terminal-green-dim space-y-1"
        >
          <div><span className="text-terminal-purple">Protocol:</span> HTTPS_SECURED</div>
          <div><span className="text-terminal-purple">Encryption:</span> AES_256_STANDARD</div>
          <div><span className="text-terminal-purple">Timestamp:</span> {new Date().toLocaleTimeString()}</div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Register;