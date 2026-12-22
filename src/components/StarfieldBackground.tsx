import React, { useEffect, useRef } from 'react';

export const StarfieldBackground: React.FC = () => {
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

    // Generate stars
    const starCount = Math.floor((width * height) / 4000);
    const stars: { x: number; y: number; radius: number; baseAlpha: number; alpha: number; speed: number; color: string }[] = [];
    const colors = ['#ffffff', '#38BDF8', '#8B5CF6', '#c084fc', '#e0f2fe'];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.2,
        baseAlpha: Math.random() * 0.7 + 0.3,
        alpha: Math.random(),
        speed: (Math.random() * 0.05 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Floating nebula dust particles
    const dustCount = 35;
    const dustParticles: { x: number; y: number; radius: number; vx: number; vy: number; color: string }[] = [];
    for (let i = 0; i < dustCount; i++) {
      dustParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 120 + 40,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        color: Math.random() > 0.5 ? 'rgba(56, 189, 248, 0.03)' : 'rgba(139, 92, 246, 0.03)',
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let scrollY = window.scrollY;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    const render = () => {
      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw background gradient
      const bgGrad = ctx.createRadialGradient(
        width / 2 + (mouseX - width / 2) * 0.05,
        height / 3 + scrollY * 0.1,
        50,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#0a0a16');
      bgGrad.addColorStop(0.5, '#05050a');
      bgGrad.addColorStop(1, '#020205');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw nebula dust
      dustParticles.forEach((dust) => {
        dust.x += dust.vx;
        dust.y += dust.vy + scrollY * 0.0005;

        if (dust.x < -dust.radius) dust.x = width + dust.radius;
        if (dust.x > width + dust.radius) dust.x = -dust.radius;
        if (dust.y < -dust.radius) dust.y = height + dust.radius;
        if (dust.y > height + dust.radius) dust.y = -dust.radius;

        const grad = ctx.createRadialGradient(dust.x, dust.y, 0, dust.x, dust.y, dust.radius);
        grad.addColorStop(0, dust.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, dust.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw stars with parallax
      const parallaxFactor = 0.03;
      const mouseOffsetX = (mouseX - width / 2) * parallaxFactor;
      const mouseOffsetY = (mouseY - height / 2) * parallaxFactor + scrollY * 0.2;

      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > star.baseAlpha || star.alpha < 0.1) {
          star.speed = -star.speed;
        }

        const renderX = (star.x - mouseOffsetX * (star.radius * 0.5)) % width;
        const renderY = (star.y - mouseOffsetY * (star.radius * 0.5)) % height;
        const adjustedX = renderX < 0 ? renderX + width : renderX;
        const adjustedY = renderY < 0 ? renderY + height : renderY;

        ctx.fillStyle = star.color;
        ctx.globalAlpha = Math.max(0.1, star.alpha);
        ctx.beginPath();
        ctx.arc(adjustedX, adjustedY, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Glow for brighter stars
        if (star.radius > 1.2) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};
