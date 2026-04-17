import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TerminalLogs = ({ logs = [], speed = 300 }) => {
  const [displayedLogs, setDisplayedLogs] = useState([]);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < logs.length) {
        setDisplayedLogs(prev => [...prev, logs[currentIndex]]);
        currentIndex++;
      }
    }, speed);

    return () => clearInterval(interval);
  }, [logs, speed]);

  return (
    <div className="terminal-box font-mono text-xs text-terminal-green space-y-1 max-h-48 overflow-y-auto">
      {displayedLogs.map((log, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-green-400"
        >
          <span className="text-terminal-cyan">[{new Date().toLocaleTimeString()}]</span>
          {' '}<span className="text-terminal-green-bright">{log}</span>
        </motion.div>
      ))}
      {displayedLogs.length > 0 && (
        <div className="typing-cursor" />
      )}
    </div>
  );
};

export default TerminalLogs;
