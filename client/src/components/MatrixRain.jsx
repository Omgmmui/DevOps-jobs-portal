import React, { useEffect } from 'react';

const MatrixRain = () => {
  useEffect(() => {
    const container = document.getElementById('matrix-container');
    if (!container) return;

    const chars = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾﾀﾁﾂﾃﾄﾅﾆﾇﾈﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾙﾜﾝ';
    
    const createMatrixChar = () => {
      const char = document.createElement('div');
      char.className = 'matrix-char';
      char.textContent = chars[Math.floor(Math.random() * chars.length)];
      
      const x = Math.random() * 100;
      const delay = Math.random() * 2;
      const duration = 20 + Math.random() * 10;
      
      char.style.left = `${x}%`;
      char.style.top = '-100px';
      char.style.animation = `matrix-rain ${duration}s linear ${delay}s`;
      char.style.fontSize = `${8 + Math.random() * 12}px`;
      char.style.opacity = Math.random() * 0.5 + 0.3;
      
      return char;
    };

    const interval = setInterval(() => {
      if (container.children.length < 50) {
        const char = createMatrixChar();
        container.appendChild(char);
        
        setTimeout(() => char.remove(), 30000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return <div id="matrix-container" className="matrix-container" />;
};

export default MatrixRain;
