import { useEffect, useRef } from 'react';

const PixelSnow = ({
  color = '#ffffff',
  variant = 'round',
  density = 0.3,
  speed = 2.5,
  wind = 2,
  flakeSize = 1,
  pixelSize = 1,
  glow = 1.15,
  mouseInteraction = false,
  sway = 0.45,
  twinkle = 0.3,
  depth = 0,
  brightness = 0.75,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.addEventListener('resize', handleResize);
    if (mouseInteraction) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    const count = Math.max(20, Math.floor((width * height) / 14000 * density * 3));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (Math.random() * 2 + 1) * flakeSize,
      d: Math.random() * 0.5 + 0.5,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.05 + 0.01,
    }));

    let tick = 0;

    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      if (glow > 1) {
        ctx.shadowColor = color;
        ctx.shadowBlur = (glow - 1) * 20;
      }

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const depthScale = depth > 0 ? 0.5 + f.d * 0.5 : 1;

        f.y += speed * f.d * depthScale * 0.6;
        f.x += wind * 0.3 + Math.sin(tick * 2 + f.phase) * sway;

        if (mouseInteraction && mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100 && dist > 0) {
            f.x += (dx / dist) * 1.5;
            f.y += (dy / dist) * 1.5;
          }
        }

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = width + 10;
        }

        const twinkleAlpha =
          twinkle > 0
            ? 1 - twinkle * 0.5 * (1 + Math.sin(tick * 6 + f.phase * 10))
            : 1;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, brightness * twinkleAlpha * f.d));
        ctx.fillStyle = color;

        const size = Math.max(1, Math.round((f.r * depthScale) / pixelSize) * pixelSize);

        if (variant === 'round') {
          ctx.beginPath();
          ctx.arc(f.x, f.y, size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(Math.round(f.x), Math.round(f.y), size, size);
        }
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (mouseInteraction) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [
    color,
    variant,
    density,
    speed,
    wind,
    flakeSize,
    pixelSize,
    glow,
    mouseInteraction,
    sway,
    twinkle,
    depth,
    brightness,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block pointer-events-none"
    />
  );
};

export default PixelSnow;
