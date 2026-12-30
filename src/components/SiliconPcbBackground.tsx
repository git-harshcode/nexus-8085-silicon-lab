import React, { useEffect, useRef } from 'react';

interface SiliconPcbBackgroundProps {
  opacity?: number;
}

export const SiliconPcbBackground: React.FC<SiliconPcbBackgroundProps> = ({ opacity = 0.45 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse coordinates for interactive glow
    const mouse = { x: width / 2, y: height / 2, active: false };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Silicon PCB Trace Nodes (arranged in semi-orthogonal grid)
    interface TraceNode {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      type: 'via' | 'pad' | 'junction';
      size: number;
      pulse: number;
    }

    const gridSize = 72;
    const cols = Math.ceil(width / gridSize) + 1;
    const rows = Math.ceil(height / gridSize) + 1;
    const nodes: TraceNode[] = [];

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        // Randomly populate ~35% of grid points for clean PCB topology
        if ((c * 7 + r * 13) % 5 === 0 || Math.random() < 0.28) {
          const x = c * gridSize + (Math.sin(c + r) * 12);
          const y = r * gridSize + (Math.cos(c * 2 + r) * 12);
          const types: ('via' | 'pad' | 'junction')[] = ['via', 'pad', 'junction'];
          nodes.push({
            x,
            y,
            baseX: x,
            baseY: y,
            type: types[(c + r) % 3],
            size: (c + r) % 3 === 0 ? 3 : 2,
            pulse: Math.random() * Math.PI * 2
          });
        }
      }
    }

    // Signals propagating along circuit traces
    interface SignalPacket {
      fromIndex: number;
      toIndex: number;
      progress: number;
      speed: number;
      color: string;
      trailLength: number;
    }

    const packets: SignalPacket[] = [];
    const colors = ['#f59e0b', '#fbbf24', '#3b82f6', '#60a5fa', '#10b981', '#ec4899'];

    // Find nearby node pairs for routing
    const routes: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = Math.abs(nodes[i].x - nodes[j].x);
        const dy = Math.abs(nodes[i].y - nodes[j].y);
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Connect if close enough (representing traces)
        if (dist < 130 && (dx < 30 || dy < 30 || Math.abs(dx - dy) < 20)) {
          routes.push([i, j]);
        }
      }
    }

    // Create packets that follow routes
    const activeRouteCount = Math.min(routes.length, 24);
    for (let i = 0; i < activeRouteCount; i++) {
      const route = routes[Math.floor(Math.random() * routes.length)];
      if (route) {
        packets.push({
          fromIndex: route[0],
          toIndex: route[1],
          progress: Math.random(),
          speed: Math.random() * 0.012 + 0.006,
          color: colors[i % colors.length],
          trailLength: Math.floor(Math.random() * 3 + 2)
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle Silicon Substrate Grid
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.035)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Draw Gold & Copper PCB Orthogonal Traces
      for (const [i, j] of routes) {
        const n1 = nodes[i];
        const n2 = nodes[j];
        if (!n1 || !n2) continue;

        // Trace line with 45-degree chamfer
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.12)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);

        // 45-degree angle routing
        const midX = (n1.x + n2.x) / 2;
        ctx.lineTo(midX, n1.y);
        ctx.lineTo(midX, n2.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.stroke();
      }

      // Draw Nodes (Vias, Solder Pads)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.pulse += 0.025;
        const glow = (Math.sin(n.pulse) + 1) * 0.5;

        // Via outer ring
        if (n.type === 'via') {
          ctx.strokeStyle = `rgba(245, 158, 11, ${0.25 + glow * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size + 2.5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(245, 158, 11, ${0.4 + glow * 0.4})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (n.type === 'pad') {
          // Square surface mount pad
          ctx.fillStyle = `rgba(59, 130, 246, ${0.2 + glow * 0.3})`;
          ctx.fillRect(n.x - 2.5, n.y - 2.5, 5, 5);
        } else {
          // Junction dot
          ctx.fillStyle = `rgba(16, 185, 129, ${0.3 + glow * 0.4})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Interactive mouse proximity glow
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const factor = (1 - dist / 150);
            ctx.fillStyle = `rgba(245, 158, 11, ${factor * 0.5})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.size + factor * 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Signal Packets Moving Along Traces
      for (const p of packets) {
        p.progress += p.speed;
        if (p.progress >= 1) {
          p.progress = 0;
          if (routes.length > 0) {
            const nextRoute = routes[Math.floor(Math.random() * routes.length)];
            if (nextRoute) {
              p.fromIndex = nextRoute[0];
              p.toIndex = nextRoute[1];
            }
          }
        }

        const n1 = nodes[p.fromIndex];
        const n2 = nodes[p.toIndex];
        if (n1 && n2) {
          const midX = (n1.x + n2.x) / 2;
          let px = n1.x;
          let py = n1.y;

          if (p.progress < 0.5) {
            // First leg: n1.x -> midX, y = n1.y
            const sub = p.progress * 2;
            px = n1.x + (midX - n1.x) * sub;
            py = n1.y;
          } else {
            // Second leg: midX -> midX, y moves to n2.y then to n2.x
            const sub = (p.progress - 0.5) * 2;
            px = midX + (n2.x - midX) * sub;
            py = n1.y + (n2.y - n1.y) * sub;
          }

          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity }}
    />
  );
};

export default SiliconPcbBackground;
