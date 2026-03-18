import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

@Component({
  selector: 'app-particles',
  standalone: true,
  templateUrl: './particles.component.html',
  styleUrl: './particles.component.scss'
})
export class ParticlesComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private stars: Star[] = [];
  private animationId = 0;
  private mouseX = -1000;
  private mouseY = -1000;

  @HostListener('window:resize')
  onResize() {
    this.setupCanvas();
    this.createStars();
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    // Mouse coordinates relative to the viewport
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  }

  ngAfterViewInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.setupCanvas();
    this.createStars();
    this.animate();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
  }

  private setupCanvas() {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight; // Viewport height
  }

  private createStars() {
    this.stars = [];
    const fullHeight = document.documentElement.scrollHeight || window.innerHeight * 3;
    const area = window.innerWidth * fullHeight;
    const numStars = Math.floor(area / 2200); // Balanced density
    
    for (let i = 0; i < numStars; i++) {
      this.stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * fullHeight,
        radius: Math.random() * 1.0 + 0.4, // Balanced size (0.4 - 1.4)
        opacity: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.4 + 0.1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }
  }

  private animate() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    const scrollY = window.scrollY || window.pageYOffset;
    const repulsionRadius = 190; 
    const repulsionStrength = 40; 

    for (const star of this.stars) {
      // Calculate position relative to viewport
      const screenY = star.y - scrollY;

      // Skip stars far outside the viewport for performance
      if (screenY < -100 || screenY > canvas.height + 100) continue;

      star.twinklePhase += star.twinkleSpeed;
      const twinkle = (Math.sin(star.twinklePhase) + 1) / 2;
      const opacity = star.opacity * (0.35 + twinkle * 0.65);

      // Magnetic Repulsion Logic (Viewport-based)
      let dx = 0;
      let dy = 0;
      let drawRadius = star.radius;

      const distMouseX = this.mouseX - star.x;
      const distMouseY = this.mouseY - screenY;
      const distance = Math.sqrt(distMouseX * distMouseX + distMouseY * distMouseY);

      if (distance < repulsionRadius && distance > 0) {
        const force = (repulsionRadius - distance) / repulsionRadius;
        dx = -(distMouseX / distance) * force * repulsionStrength;
        dy = -(distMouseY / distance) * force * repulsionStrength;
        drawRadius = star.radius + (force * 1.8); // Slightly more expansion
      }

      const drawX = star.x + dx;
      const drawY = screenY + dy;

      this.ctx.beginPath();
      this.ctx.arc(drawX, drawY, drawRadius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(215, 235, 255, ${opacity})`;
      this.ctx.fill();

      // Glow effect on stars
      if (drawRadius > 0.9) {
        this.ctx.beginPath();
        this.ctx.arc(drawX, drawY, drawRadius * 4, 0, Math.PI * 2);
        const gradient = this.ctx.createRadialGradient(
          drawX, drawY, 0,
          drawX, drawY, drawRadius * 4
        );
        gradient.addColorStop(0, `rgba(180, 205, 255, ${opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(180, 205, 255, 0)');
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
      }
    }

    this.animationId = requestAnimationFrame(() => this.animate());
  }
}
