export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          black: '#000000',
          green: '#00ff00',
          'green-dark': '#00cc00',
          'green-dim': '#0f5722',
          'green-glow': '#00ff00',
          cyan: '#00ffff',
          purple: '#bf00ff',
          dark: '#0a0a0a',
          darker: '#050505',
        },
      },
      fontFamily: {
        mono: ['"Fira Code"', '"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'typing': 'typing 0.15s steps(1)',
        'glitch': 'glitch 0.3s infinite',
        'matrix-rain': 'matrix-rain 20s linear infinite',
        'scan': 'scan 8s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        glow: {
          '0%, 100%': { 
            textShadow: '0 0 5px #00ff00, 0 0 10px #00ff00, 0 0 15px #00ff00',
            boxShadow: '0 0 5px #00ff00, 0 0 10px #00ff00, inset 0 0 5px rgba(0, 255, 0, 0.1)',
          },
          '50%': { 
            textShadow: '0 0 10px #00ff00, 0 0 20px #00ff00, 0 0 30px #00ff00',
            boxShadow: '0 0 10px #00ff00, 0 0 20px #00ff00, inset 0 0 10px rgba(0, 255, 0, 0.2)',
          },
        },
        glitch: {
          '0%': { 
            textShadow: '-2px 0 #00ffff, 2px 0 #bf00ff',
            transform: 'translateX(0)',
          },
          '20%': { 
            textShadow: '-2px 0 #00ffff, 2px 0 #bf00ff',
            transform: 'translateX(-2px)',
          },
          '40%': { 
            textShadow: '-2px 0 #00ffff, 2px 0 #bf00ff',
            transform: 'translateX(2px)',
          },
          '60%': { 
            textShadow: '-2px 0 #bf00ff, 2px 0 #00ffff',
            transform: 'translateX(-2px)',
          },
          '80%': { 
            textShadow: '-2px 0 #bf00ff, 2px 0 #00ffff',
            transform: 'translateX(0)',
          },
          '100%': { 
            textShadow: '-2px 0 #00ffff, 2px 0 #bf00ff',
            transform: 'translateX(0)',
          },
        },
        'matrix-rain': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}