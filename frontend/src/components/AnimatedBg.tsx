import React, { useRef, useEffect } from "react";

interface Props {
  condition?: string; // e.g. "Clear", "Clouds", "Rain"
}

const AnimatedBg: React.FC<Props> = ({ condition }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let width = canvas.width;
    let height = canvas.height;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = canvas.width;
      height = canvas.height;
    };
    window.addEventListener("resize", resize);

    // ----------------------------
    // WEATHER COLOR PRESETS
    // ----------------------------
    const weatherColors = {
      Clear: ["rgba(255,180,80,0.4)", "rgba(255,120,60,0.35)", "rgba(255,210,120,0.3)"],
      Clouds: ["rgba(180,200,220,0.35)", "rgba(140,160,180,0.3)", "rgba(110,130,150,0.28)"],
      Rain: ["rgba(30,80,140,0.4)", "rgba(20,60,120,0.35)", "rgba(10,40,100,0.3)"],
      Snow: ["rgba(220,240,255,0.5)", "rgba(200,220,255,0.35)", "rgba(180,200,255,0.3)"],
      Thunderstorm: ["rgba(120,0,180,0.45)", "rgba(90,0,140,0.35)", "rgba(50,0,100,0.3)"],
      Default: ["rgba(0,150,255,0.4)", "rgba(100,0,255,0.35)", "rgba(0,255,180,0.3)"]
    };

    const colors =
      weatherColors[
        (condition?.toString() as keyof typeof weatherColors) || "Default"
      ] || weatherColors.Default;

    // ----------------------------
    // Aurora Gradient Animation
    // ----------------------------
    let t = 0;

    const drawAurora = () => {
      t += 0.003;

      const gradient = ctx!.createLinearGradient(
        0,
        0,
        width,
        height * (1 + Math.sin(t) * 0.2)
      );

      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(0.5, colors[1]);
      gradient.addColorStop(1, colors[2]);

      ctx!.fillStyle = gradient;
      ctx!.fillRect(0, 0, width, height);
    };

    // ----------------------------
    // Glow Particles
    // ----------------------------
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      glow: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.2 + 0.8;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.glow = Math.random() * 10 + 6;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx!.shadowBlur = this.glow;
        ctx!.shadowColor = "rgba(255,255,255,0.6)";
        ctx!.fillStyle = "rgba(255,255,255,0.7)";
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 80; i++) particles.push(new Particle());

    // ----------------------------
    // Rain Effect (for 'Rain')
    // ----------------------------
    class RainDrop {
      x: number;
      y: number;
      len: number;
      speed: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.len = Math.random() * 20 + 10;
        this.speed = Math.random() * 4 + 4;
      }

      update() {
        this.y += this.speed;
        if (this.y > height) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw() {
        ctx!.strokeStyle = "rgba(200,200,255,0.5)";
        ctx!.lineWidth = 1.2;
        ctx!.beginPath();
        ctx!.moveTo(this.x, this.y);
        ctx!.lineTo(this.x, this.y + this.len);
        ctx!.stroke();
      }
    }

    const rainDrops: RainDrop[] = [];
    if (condition === "Rain") {
      for (let i = 0; i < 120; i++) rainDrops.push(new RainDrop());
    }

    // ----------------------------
    // Snow Effect (for 'Snow')
    // ----------------------------
    class SnowFlake {
      x: number;
      y: number;
      size: number;
      speed: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.speed = Math.random() * 1 + 0.5;
      }

      update() {
        this.y += this.speed;
        if (this.y > height) {
          this.y = -5;
          this.x = Math.random() * width;
        }
      }

      draw() {
        ctx!.fillStyle = "rgba(255,255,255,0.9)";
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const snowFlakes: SnowFlake[] = [];
    if (condition === "Snow") {
      for (let i = 0; i < 80; i++) snowFlakes.push(new SnowFlake());
    }

    // ----------------------------
    // Lightning Effect (Thunderstorm)
    // ----------------------------
    let lightningTimer = 0;

    const drawLightning = () => {
      if (Math.random() < 0.003) {
        lightningTimer = 10;
      }

      if (lightningTimer > 0) {
        ctx!.fillStyle = "rgba(255,255,255,0.25)";
        ctx!.fillRect(0, 0, width, height);
        lightningTimer--;
      }
    };

    // ----------------------------
    // Main Animation Loop
    // ----------------------------
    const animate = () => {
      ctx!.clearRect(0, 0, width, height);

      drawAurora();
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      if (condition === "Rain") rainDrops.forEach((r) => { r.update(); r.draw(); });
      if (condition === "Snow") snowFlakes.forEach((s) => { s.update(); s.draw(); });
      if (condition === "Thunderstorm") drawLightning();

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", resize);
  }, [condition]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0"
      style={{ pointerEvents: "none" }}
    />
  );
};

export default AnimatedBg;
