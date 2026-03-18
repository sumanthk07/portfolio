import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParticlesComponent } from './components/particles/particles.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ParticlesComponent,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Sumanth K - Portfolio';
  cursorX = 0;
  cursorY = 0;
  cursorRingX = 0;
  cursorRingY = 0;
  isHovering = false;
  private rafId = 0;

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
  }

  ngOnInit() {
    this.animateRing();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.rafId);
  }

  onLinkEnter() { this.isHovering = true; }
  onLinkLeave() { this.isHovering = false; }

  private animateRing() {
    // Smooth follow for ring
    this.cursorRingX += (this.cursorX - this.cursorRingX) * 0.12;
    this.cursorRingY += (this.cursorY - this.cursorRingY) * 0.12;
    this.rafId = requestAnimationFrame(() => this.animateRing());
  }
}
