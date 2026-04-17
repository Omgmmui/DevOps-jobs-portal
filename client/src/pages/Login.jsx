import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TerminalBox from '../components/TerminalBox';
import TypingAnimation from '../components/TypingAnimation';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Login failed');
        setLoading(false);
        return;
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setAuthenticated(true);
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

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <TerminalBox title="AUTHENTICATION_GATEWAY" header className="space-y-6">
          {/* STATUS MESSAGE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-terminal-green-dim text-xs md:text-sm font-mono"
          >
            <TypingAnimation
              texts={['> Initializing secure authentication...', '> Validating credentials...']}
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
          {authenticated && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 border border-terminal-green/50 bg-terminal-green/10 text-terminal-green font-mono text-xs md:text-sm rounded-sm"
            >
              <span className="text-terminal-green">✓ AUTHENTICATED: </span>
              Redirecting to dashboard...
            </motion.div>
          )}

          {/* LOGIN FORM */}
          {!authenticated && (
            <motion.form
              onSubmit={handleSubmit}
              variants={containerVariants}
              className="space-y-4"
            >
              {/* EMAIL FIELD */}
              <motion.div
                variants={containerVariants}
                className="space-y-2"
              >
                <label className="block text-terminal-cyan text-xs md:text-sm font-mono tracking-widest uppercase">
                  &gt; Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="terminal-input w-full"
                  placeholder="developer@company.com"
                  required
                  disabled={loading}
                />
              </motion.div>

              {/* PASSWORD FIELD */}
              <motion.div
                variants={containerVariants}
                className="space-y-2"
              >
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

              {/* SUBMIT BUTTON */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="command-btn w-full py-3 text-sm md:text-base font-bold uppercase tracking-widest"
              >
                {loading ? (
                  <span className="animate-pulse">[⟳] Authenticating...</span>
                ) : (
                  <span>[&gt;] Execute Login</span>
                )}
              </motion.button>
            </motion.form>
          )}
        </TerminalBox>

        {/* FOOTER LINK */}
        {!authenticated && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-xs md:text-sm font-mono text-terminal-green-dim space-y-2"
          >
            <div>
              <span>// New user? </span>
              <Link
                to="/register"
                className="text-terminal-cyan hover:text-terminal-green transition-all duration-300"
              >
                [REGISTER_HERE]
              </Link>
            </div>
            <div className="text-terminal-purple text-xs">
              // Secure encrypted connection established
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
          <div><span className="text-terminal-purple">Session:</span> {new Date().toLocaleTimeString()}</div>
          <div><span className="text-terminal-purple">Protocol:</span> HTTPS_SECURED</div>
          <div><span className="text-terminal-purple">Encryption:</span> AES_256_STANDARD</div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;