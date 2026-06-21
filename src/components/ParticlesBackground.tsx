import { useEffect, useRef } from 'react';

const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let particlesArray: any[] = [];
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('resize', handleResize);

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5;
        
        // Slow drift upwards and slightly sideways
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * -0.4 - 0.1;
        
        // Occasional bright white particle for realism
        const isBright = Math.random() > 0.95;
        if (isBright) {
          this.color = `rgba(255, 255, 255, ${Math.random() * 0.15 + 0.05})`;
        } else {
          this.color = `rgba(255, 26, 64, ${Math.random() * 0.15 + 0.05})`;
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Wrap around screen
        if (this.x > w) this.x = 0;
        else if (this.x < 0) this.x = w;
        
        if (this.y < 0) this.y = h;
        else if (this.y > h) this.y = 0;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        // Optimization: fillRect is dramatically faster than arc for tiny particles
        ctx.fillRect(this.x, this.y, this.size * 2, this.size * 2);
      }
    }

    const init = () => {
      particlesArray = [];
      // Calculate particle count based on screen area to ensure even density,
      // but cap at 150 to prevent severe CPU/GPU drain on 4K/Ultra-wide monitors.
      const numberOfParticles = Math.min(Math.floor((w * h) / 6000), 150);
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }} />;
};

export default ParticlesBackground;
