import { useEffect, useRef } from 'react';

export default function MeteorBackground({ cardRef, onImpact }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Removed mouse trailing stardust effect as requested


    // --- REPLICATING THREE.JS ADDITIVE BLENDING PARTICLES IN 2D CANVAS ---
    const createColoredDisc = (r, g, b) => {
      const c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      const x = c.getContext('2d');
      const grd = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, `rgba(255,255,255,1)`);
      grd.addColorStop(0.35, `rgba(${r},${g},${b},0.8)`);
      grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
      x.fillStyle = grd;
      x.beginPath();
      x.arc(32, 32, 32, 0, Math.PI * 2);
      x.fill();
      return c;
    };
    // Colors from Rana three-scene.js
    const goldDisc = createColoredDisc(245, 224, 158); // GOLD3
    const roseDisc = createColoredDisc(233, 134, 155); // ROSEL
    const creamDisc = createColoredDisc(245, 237, 228); // CREAM

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        // Gentle, elegant outward drift
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.5 + 0.5;
        this.velocity = {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed
        };
        this.life = 1.0;
        this.decay = Math.random() * 0.015 + 0.01;
        this.size = Math.random() * 15 + 10;
        this.isGold = Math.random() > 0.5;
      }
      
      update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.life -= this.decay;
        if (this.life > 0) {
          ctx.globalAlpha = Math.pow(this.life, 1.5);
          const s = this.size * this.life;
          ctx.drawImage(this.isGold ? goldDisc : roseDisc, this.x - s/2, this.y - s/2, s, s);
        }
      }
    }

    class Meteor {
      constructor() {
        this.x = Math.random() * width;
        this.y = -50;
        // Speeds matching three-scene.js
        const sp = 0.85 + Math.random() * 0.55;
        this.velocity = {
          x: -sp * 4,
          y: (sp * (0.45 + Math.random() * 0.35)) * 12
        };
        this.tail = [];
        this.dead = false;
        this.opacity = 0; // fade in
        this.lifeTime = 0;
      }

      update(cardRect, spawnParticles) {
        if (this.dead) return;

        this.lifeTime += 0.016;
        // Fade in and out like three-scene.js
        this.opacity = Math.sin(Math.min(this.lifeTime / 1.05, 1) * Math.PI) * 0.95;

        this.tail.unshift({ x: this.x, y: this.y });
        if (this.tail.length > 12) {
          this.tail.pop();
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Collision Check with Glass Card
        if (cardRect && !this.dead && this.lifeTime > 0.2) {
          if (
            this.x > cardRect.left - 15 &&
            this.x < cardRect.right + 15 &&
            this.y > cardRect.top - 15 &&
            this.y < cardRect.bottom + 15
          ) {
            this.dead = true;
            spawnParticles(this.x, this.y);
            if (onImpact) onImpact();
          }
        }

        if (this.lifeTime > 1.2 || this.y > height + 50 || this.x < -50) {
          this.dead = true;
        }

        if (!this.dead) {
          // Draw tail with additive blending
          for (let i = 0; i < this.tail.length; i++) {
            const p = this.tail[i];
            const f = 1 - (i / this.tail.length); // 1 is head, 0 is tail tip
            const alpha = Math.pow(f, 1.5) * this.opacity;
            const size = 35 * f; // scale down towards the tail
            
            ctx.globalAlpha = alpha;
            // Interpolate visually between Gold and Rose based on position in tail
            const disc = i < this.tail.length / 2 ? goldDisc : roseDisc;
            ctx.drawImage(disc, p.x - size/2, p.y - size/2, size, size);
          }
        }
      }
    }

    let meteors = [];
    let particles = [];

    const spawnParticles = (x, y) => {
      // Create a gentle, beautiful explosion of additive particles
      for (let i = 0; i < 25; i++) {
        particles.push(new Particle(x, y));
      }
    };

    // Static stars (Rana persistent galaxy bg3d)
    const stars = Array.from({ length: 180 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 2,
      alpha: Math.random() * 0.8 + 0.1,
      isGold: Math.random() > 0.8
    }));

    const render = () => {
      // Clear canvas with trail effect
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = 'rgba(2, 1, 3, 0.4)'; // Match #020103 from styles.css
      ctx.fillRect(0, 0, width, height);

      // Additive blending for everything else (True Cinematic Glow)
      ctx.globalCompositeOperation = 'lighter';

      // Draw stars
      stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.drawImage(star.isGold ? goldDisc : creamDisc, star.x, star.y, star.size, star.size);
      });

      // Get current card bounds
      let cardRect = null;
      if (cardRef && cardRef.current) {
        cardRect = cardRef.current.getBoundingClientRect();
      }

      // Spawn meteors
      if (Math.random() < 0.02) { // 2% chance per frame
        meteors.push(new Meteor());
      }

      meteors.forEach(m => m.update(cardRect, spawnParticles));
      particles.forEach(p => p.update());

      meteors = meteors.filter(m => !m.dead);
      particles = particles.filter(p => p.life > 0);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [cardRef, onImpact]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020103]">
      {/* Drifting Auras (Rana style fx.css) */}
      <div className="absolute inset-[-25%] opacity-50 mix-blend-screen blur-[45px]">
        {/* a1: Reddish */}
        <div className="absolute w-[46vw] h-[46vw] left-[-4vw] top-[-6vw] rounded-full animate-aura1"
             style={{ background: 'radial-gradient(circle, rgba(158,16,32,0.55), transparent 64%)' }} />
        {/* a2: Gold */}
        <div className="absolute w-[38vw] h-[38vw] right-[-6vw] top-[16vh] rounded-full animate-aura2"
             style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.4), transparent 64%)' }} />
        {/* a3: Rose */}
        <div className="absolute w-[52vw] h-[52vw] left-[16vw] bottom-[-16vw] rounded-full animate-aura3"
             style={{ background: 'radial-gradient(circle, rgba(200,24,74,0.45), transparent 64%)' }} />
      </div>

      {/* Film Grain */}
      <div className="absolute inset-0 opacity-[0.038] mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.88%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")' }}>
      </div>

      {/* Meteors & Stardust Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10" />
    </div>
  );
}
