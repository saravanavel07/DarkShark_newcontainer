import React, { useEffect, useRef } from 'react';
import { ThemeMode, BackgroundStyle, AccentColor } from '../types';

interface OceanBackgroundProps {
  theme?: ThemeMode;
  backgroundStyle?: BackgroundStyle;
  accentColor?: AccentColor;
}

export const OceanBackground: React.FC<OceanBackgroundProps> = ({
  theme = 'deep-marine',
  backgroundStyle = 'particles',
  accentColor = 'teal',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      color: string;
      alpha: number;
      alphaChange: number;
    }

    const particlePalette = [
      '#ffffff', // crisp white
      '#eddcc8', // warm sand
      '#f5efe6', // light sand
      '#c4b5fd', // pastel lavender
      '#a5f3fc', // pastel cyan
      '#fed7aa', // pastel peach
      '#ff2a55', // predator crimson red
    ];

    const particleCount = 45;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.6,
      speedY: -(Math.random() * 0.45 + 0.15),
      speedX: Math.sin(Math.random() * Math.PI) * 0.25,
      color: particlePalette[Math.floor(Math.random() * particlePalette.length)],
      alpha: Math.random() * 0.5 + 0.2,
      alphaChange: (Math.random() * 0.008 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
    }));

    interface SonarWave {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      speed: number;
      alpha: number;
    }

    const sonarWaves: SonarWave[] = [
      { x: width * 0.22, y: height * 0.32, radius: 20, maxRadius: 360, speed: 0.7, alpha: 0.25 },
      { x: width * 0.78, y: height * 0.68, radius: 80, maxRadius: 420, speed: 0.55, alpha: 0.2 },
    ];

    let t = 0;
    let lightningFlash = 0;

    const render = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Deep dark oceanic backdrop with blur texture
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        60,
        width * 0.5,
        height * 0.55,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#0c1524');
      bgGrad.addColorStop(0.5, '#070d17');
      bgGrad.addColorStop(1, '#04070e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Occasional gentle atmospheric thunder ambient flash
      if (Math.random() < 0.006 && lightningFlash <= 0) {
        lightningFlash = 0.22;
      }
      if (lightningFlash > 0) {
        ctx.fillStyle = `rgba(165, 243, 252, ${lightningFlash})`;
        ctx.fillRect(0, 0, width, height);
        lightningFlash -= 0.015;
      }

      // Drafting Grid with Sand & White accents
      ctx.save();
      ctx.strokeStyle = 'rgba(231, 216, 201, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 48;
      
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Calliperri engineering marks
      ctx.fillStyle = 'rgba(231, 216, 201, 0.25)';
      ctx.font = '9px monospace';
      ctx.fillText('+ [eBPF ZERO-DAEMON MESH]', 28, 40);
      ctx.fillText('+ [SUB-0.15ms KERNEL BYPASS]', width - 210, 40);
      ctx.restore();

      // Continuous Sonar rings with Sand & Red highlights
      sonarWaves.forEach((wave) => {
        wave.radius += wave.speed;
        const progress = wave.radius / wave.maxRadius;
        const currentAlpha = Math.max(0, (1 - progress) * wave.alpha);

        if (wave.radius > wave.maxRadius) {
          wave.radius = 12;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(231, 216, 201, ${currentAlpha})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        if (wave.radius > 50) {
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, wave.radius * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 42, 85, ${currentAlpha * 0.7})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        ctx.restore();
      });

      // Floating living micro-particles (continuous motion)
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t + p.y * 0.01) * 0.2;
        p.alpha += p.alphaChange;

        if (p.alpha <= 0.08 || p.alpha >= 0.75) {
          p.alphaChange = -p.alphaChange;
        }

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        if (p.color === '#ff2a55') {
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#ff2a55';
        } else if (p.color === '#ffffff') {
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#ffffff';
        }
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, backgroundStyle, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-10 w-full h-full"
    />
  );
};
