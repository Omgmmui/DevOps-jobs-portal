import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import TypingAnimation from '../components/TypingAnimation';
import TerminalBox from '../components/TerminalBox';
import TerminalLogs from '../components/TerminalLogs';

const typingTexts = [
  '> ACCESSING DEVOPS JOB PORTAL...',
  '> SCANNING NATIONAL TECH HUB...',
  '> LOADING KUBERNETES CLUSTERS...',
  '> CONNECTING TO SECURED DATABASE...',
];

function Home() {
  const [showContent, setShowContent] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState([]);

  const bootLogs = [
    '[SYSTEM] Initializing DevOps Job Portal v2.0.1',
    '[KERNEL] Loading core modules...',
    '[CPU] Quantum processor detected',
    '[MEMORY] 128GB DDR5 SDRAM online',
    '[STORAGE] SSD cluster configured',
    '[NETWORK] Establishing secure tunnels...',
    '[FIREWALL] All encryption layers active',
    '[DATABASE] Connecting to job matrix',
    '[API] REST endpoints initialized',
    '[AUTH] Security protocols engaged',
    '[STATUS] System fully operational',
  ];

  useEffect(() => {
    const sequence = bootLogs.map((log, idx) => ({
      text: log,
      delay: idx * 150,
    }));

    sequence.forEach(({ text, delay }) => {
      setTimeout(() => {
        setVisibleLogs(prev => [...prev, text]);
        if (text.includes('OPERATIONAL')) {
          setTimeout(() => setShowContent(true), 500);
        }
      }, delay);
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const StatBox = ({ number, label }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 0, 0.5)' }}
      className="terminal-box text-center cursor-pointer"
    >
      <div className="text-3xl md:text-4xl font-mono text-terminal-green-bright text-glow-bright mb-2">
        {number}
      </div>
      <div className="text-xs md:text-sm text-terminal-green-dim uppercase tracking-widest">
        {label}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-terminal-black pt-20">
      {/* BOOT SEQUENCE SCREEN */}
      {!showContent ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center min-h-screen"
        >
          <div className="w-full max-w-3xl mx-auto px-4">
            <TerminalBox title="SYSTEM_BOOT" header>
              <div className="space-y-1 font-mono text-xs md:text-sm max-h-96 overflow-y-auto">
                {visibleLogs.map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-terminal-green"
                  >
                    <span className="text-terminal-cyan">[{idx.toString().padStart(2, '0')}]</span>
                    <span className="text-terminal-green-dim"> $ </span>
                    <span className="text-terminal-green-bright">{log}</span>
                  </motion.div>
                ))}
                {visibleLogs.length < bootLogs.length && (
                  <motion.div
                    animate={{ opacity: [0.5, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-terminal-green-dim"
                  >
                    <span className="text-terminal-cyan">[..]</span>
                    <span className="text-terminal-green-dim"> $ </span>
                    <span>LOADING...</span>
                  </motion.div>
                )}
              </div>
            </TerminalBox>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] py-12"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-5xl px-4 space-y-8"
          >
            {/* MAIN HERO */}
            <motion.div variants={itemVariants}>
              <TerminalBox title="MAIN_TERMINAL" header className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="py-8 md:py-12"
                >
                  <div className="mb-4 md:mb-6">
                    <TypingAnimation
                      texts={typingTexts}
                      speed={30}
                      delayBetweenTexts={2000}
                      className="text-2xl md:text-5xl font-mono font-bold text-terminal-green-bright text-glow-bright"
                      cursorClassName="text-terminal-green-bright"
                    />
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-terminal-green-dim text-xs md:text-sm font-mono max-w-2xl mx-auto leading-relaxed"
                  >
                    <span className="text-terminal-cyan">// </span>
                    Connecting DevOps professionals with premium opportunities
                    <br />
                    <span className="text-terminal-cyan">// </span>
                    Kubernetes • Docker • AWS • CI/CD • Infrastructure as Code
                    <br />
                    <span className="text-terminal-cyan">// </span>
                    <span className="text-terminal-purple">SECURED_TRANSMISSION</span> • <span className="text-terminal-purple">ENCRYPTED_CHANNELS</span>
                  </motion.p>
                </motion.div>
              </TerminalBox>
            </motion.div>

            {/* CTA BUTTONS */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/jobs"
                  className="command-btn px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-bold w-full sm:w-auto inline-block text-center"
                >
                  [&gt;] FETCH_JOBS
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/register"
                  className="command-btn px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-bold w-full sm:w-auto inline-block text-center"
                >
                  [&gt;] INIT_PROFILE
                </Link>
              </motion.div>
            </motion.div>

            {/* STATS SECTION */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatBox number="200+" label="Job Listings" />
                <StatBox number="150+" label="Companies" />
                <StatBox number="10+" label="Cities" />
              </div>
            </motion.div>

            {/* FEATURES SECTION */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <TerminalBox title="FEATURES" header>
                <ul className="space-y-2 font-mono text-xs md:text-sm text-terminal-green-dim">
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-cyan">❯ </span>Advanced job filtering
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-cyan">❯ </span>Real-time notifications
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-cyan">❯ </span>Skill-based matching
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-cyan">❯ </span>Recruiter dashboard
                  </li>
                </ul>
              </TerminalBox>

              <TerminalBox title="TECH_STACK" header>
                <ul className="space-y-2 font-mono text-xs md:text-sm text-terminal-green-dim">
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-purple">⬢ </span>React 18 + Vite
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-purple">⬢ </span>Tailwind CSS + Animations
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-purple">⬢ </span>Framer Motion
                  </li>
                  <li className="hover:text-terminal-green transition-all cursor-pointer">
                    <span className="text-terminal-purple">⬢ </span>Node.js + Express backend
                  </li>
                </ul>
              </TerminalBox>
            </motion.div>
          </motion.div>

          {/* SYSTEM STATUS BAR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="fixed bottom-4 right-4 text-xs font-mono text-terminal-green-dim space-y-1 text-right"
          >
            <div className="flex items-center gap-2 justify-end">
              <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
              <div>SYSTEM_ONLINE</div>
            </div>
            <div className="text-terminal-cyan">{new Date().toLocaleTimeString()}</div>
            <div className="text-terminal-purple">PORTAL_VERSION: 2.0.1</div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default Home;