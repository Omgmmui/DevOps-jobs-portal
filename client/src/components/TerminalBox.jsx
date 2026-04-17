import React from 'react';

const TerminalBox = ({ title, children, className = '', header = true }) => {
  return (
    <div className={`terminal-box ${className}`}>
      {header && (
        <div className="terminal-header">
          <div className="terminal-button red"></div>
          <div className="terminal-button yellow"></div>
          <div className="terminal-button green"></div>
          <span className="terminal-title">[ {title} ]</span>
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default TerminalBox;
