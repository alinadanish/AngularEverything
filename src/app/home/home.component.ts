import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

interface FeatureCard {
  title: string;
  emoji: string;
  description: string;
  route: string;
  color: string;
  accentColor: string;
  tags: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private router = inject(Router);

  features: FeatureCard[] = [
    {
      title: 'Hello Kitty Coin Grab',
      emoji: '🐱',
      description: 'A canvas-based game — collect coins, dodge obstacles, and rack up your high score!',
      route: '/coin-grab',
      color: '#F8BBD9',
      accentColor: '#E91E8C',
      tags: ['Canvas', 'Game', 'Keyboard Controls']
    }
  ];

  navigate(route: string) {
    this.router.navigate([route]);
  }
}
