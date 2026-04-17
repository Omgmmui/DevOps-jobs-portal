import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/jobs', label: 'JOBS' },
  ];

  const NavLink = ({ to, label }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative"
    >
      <Link
        to={to}
        className="px-3 py-1 font-mono text-sm tracking-widest transition-all duration-300 relative group"
      >
        <span className={`${scrolled ? 'text-terminal-green-dim group-hover:text-terminal-green' : 'text-terminal-green-dim hover:text-terminal-green'} text-glow`}>
          {label}
        </span>
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-terminal-green to-terminal-cyan group-hover:w-full transition-all duration-300"></div>
      </Link>
    </motion.div>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-terminal-black/95 border-b border-terminal-green/30 backdrop-blur' : 'bg-terminal-black border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <Link to="/" className="flex items-center gap-3">
              <span className="text-2xl font-bold text-terminal-green animate-pulse text-glow">&gt;_</span>
              <span className="font-mono text-lg tracking-[0.15em] text-terminal-green-bright group-hover:text-glow transition-all duration-300">
                DEVOPS
              </span>
              <span className="font-mono text-lg tracking-[0.15em] text-terminal-cyan group-hover:text-glow transition-all duration-300">
                PORTAL
              </span>
            </Link>
          </motion.div>
          
          {/* NAVIGATION LINKS */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.to} className="flex items-center">
                <NavLink to={link.to} label={link.label} />
                <span className="text-terminal-green-dim mx-2 opacity-50">|</span>
              </div>
            ))}

            {/* USER SECTION */}
            {user ? (
              <motion.div className="flex items-center gap-2 ml-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span className="text-terminal-green-dim text-xs font-mono tracking-wider uppercase">{user.role}</span>
                
                {user.role === 'jobseeker' && (
                  <>
                    <span className="text-terminal-green-dim opacity-50">|</span>
                    <NavLink to="/my-applications" label="APPLICATIONS" />
                  </>
                )}
                
                {user.role === 'recruiter' && (
                  <>
                    <span className="text-terminal-green-dim opacity-50">|</span>
                    <NavLink to="/post-job" label="POST_JOB" />
                  </>
                )}
                
                {user.role === 'admin' && (
                  <>
                    <span className="text-terminal-green-dim opacity-50">|</span>
                    <NavLink to="/admin" label="ADMIN" />
                  </>
                )}
                
                <span className="text-terminal-green-dim opacity-50">|</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={handleLogout}
                  className="px-3 py-1 text-xs font-mono tracking-widest text-terminal-green-dim hover:text-red-500 transition-all duration-300 cursor-pointer relative group"
                >
                  LOGOUT
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-500 group-hover:w-full transition-all duration-300"></div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div className="flex items-center gap-2 ml-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span className="text-terminal-green-dim opacity-50">|</span>
                <NavLink to="/login" label="LOGIN" />
                <span className="text-terminal-green-dim opacity-50">|</span>
                <NavLink to="/register" label="REGISTER" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
      
      {/* GLOWING BOTTOM BORDER */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-terminal-green to-transparent opacity-30"></div>
      {scrolled && <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-terminal-cyan to-transparent opacity-20"></div>}
    </nav>
  );
}

export default Navbar;