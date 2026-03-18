import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  displayText = '';
  roles = [
    'Senior Software Engineer',
    'Big Data Specialist',
    'Backend Architect',
    'Open Source Contributor'
  ];
  currentRoleIndex = 0;
  isDeleting = false;
  private typingSpeed = 80;
  private deletingSpeed = 40;
  private pauseTime = 2000;
  private timeoutId: any;

  ngOnInit() {
    this.type();
  }

  ngOnDestroy() {
    clearTimeout(this.timeoutId);
  }

  private type() {
    const currentRole = this.roles[this.currentRoleIndex];

    if (!this.isDeleting) {
      this.displayText = currentRole.substring(0, this.displayText.length + 1);
      if (this.displayText === currentRole) {
        this.timeoutId = setTimeout(() => {
          this.isDeleting = true;
          this.type();
        }, this.pauseTime);
        return;
      }
    } else {
      this.displayText = currentRole.substring(0, this.displayText.length - 1);
      if (this.displayText === '') {
        this.isDeleting = false;
        this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      }
    }

    this.timeoutId = setTimeout(
      () => this.type(),
      this.isDeleting ? this.deletingSpeed : this.typingSpeed
    );
  }
}
