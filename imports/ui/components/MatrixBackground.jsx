import React, { useRef, useEffect } from 'react';

export const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Almacenará el ID del intervalo para poder limpiarlo después
    let intervalId;

    const setupAndRun = () => {
      // Limpia cualquier intervalo anterior si la ventana se redimensiona
      if (intervalId) clearInterval(intervalId);

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
      const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const nums = '0123456789';
      const alphabet = katakana + latin + nums;

      const fontSize = 16;
      const columns = Math.floor(canvas.width / fontSize);

      const drops = [];
      for (let i = 0; i < columns; i++) {
        drops[i] = 1;
      }

      const draw = () => {
        // Fondo semitransparente para el rastro
        ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
          
          const randomColor = Math.random();
          if (randomColor < 0.5) {
            ctx.fillStyle = '#22d3ee'; // Cian principal
          } else {
            ctx.fillStyle = '#38bdf8'; // Azul claro variante
          }

          // Dibuja el carácter. La posición siempre será un entero.
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          // Reset aleatorio para que no se vea mecánico
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }

          // Incremento constante y entero. La clave del éxito.
          drops[i]++;
        }
      };

      // Inicia la animación a un ritmo constante
      // Puedes ajustar el número (33ms) para cambiar la velocidad. Menos es más rápido.
      intervalId = setInterval(draw, 30);
    };

    // Ejecuta la configuración inicial
    setupAndRun();

    // Vuelve a configurar todo si la ventana cambia de tamaño
    window.addEventListener('resize', setupAndRun);

    // Función de limpieza del efecto
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', setupAndRun);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full -z-10"
      style={{ backgroundColor: '#0f172a' }} // fondo oscuro
    />
  );
};