import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FireworksService {
  constructor() {}

  createFirework(x: number, y: number, color: string): void {
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = x + 'px';
    firework.style.top = y + 'px';

    // Create particles
    const particleCount = 12;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'firework-particle';
      particle.style.backgroundColor = color;

      // Calculate particle position in a circle
      const angle = (i / particleCount) * 2 * Math.PI;
      const distance = 50 + Math.random() * 30;
      const particleX = Math.cos(angle) * distance;
      const particleY = Math.sin(angle) * distance;

      particle.style.left = particleX + 'px';
      particle.style.top = particleY + 'px';

      firework.appendChild(particle);
    }

    // Add sparkle effect
    this.createSparkles(x, y, color);

    document.body.appendChild(firework);

    // Remove firework after animation
    setTimeout(() => {
      if (firework.parentNode) {
        firework.parentNode.removeChild(firework);
      }
    }, 1000);
  }

  createSparkles(x: number, y: number, color: string): void {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + (Math.random() - 0.5) * 100 + 'px';
        sparkle.style.top = y + (Math.random() - 0.5) * 100 + 'px';
        sparkle.style.width = '3px';
        sparkle.style.height = '3px';
        sparkle.style.backgroundColor = color;
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9997';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';

        document.body.appendChild(sparkle);

        setTimeout(() => {
          if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
          }
        }, 1000);
      }, i * 100);
    }
  }

  createRocket(x: number, color: string): void {
    const rocket = document.createElement('div');
    rocket.className = 'firework-rocket';
    rocket.style.left = x + 'px';
    rocket.style.backgroundColor = color;

    document.body.appendChild(rocket);

    // Create explosion at the end of rocket animation
    setTimeout(() => {
      const explosionY = 100 + Math.random() * 200;
      this.createFirework(x, explosionY, color);
    }, 1500);

    // Remove rocket after animation
    setTimeout(() => {
      if (rocket.parentNode) {
        rocket.parentNode.removeChild(rocket);
      }
    }, 1500);
  }

  celebrate(): void {
    const colors = [
      '#ff6b6b',
      '#4ecdc4',
      '#45b7d1',
      '#96ceb4',
      '#ffeaa7',
      '#dda0dd',
      '#98d8c8',
    ];
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Create multiple rockets
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const x = Math.random() * screenWidth;
        const color = colors[Math.floor(Math.random() * colors.length)];
        this.createRocket(x, color);
      }, i * 200);
    }

    // Create additional fireworks
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const x = Math.random() * screenWidth;
          const y = 100 + Math.random() * 300;
          const color = colors[Math.floor(Math.random() * colors.length)];
          this.createFirework(x, y, color);
        }, i * 300);
      }
    }, 1000);

    // Create confetti effect
    this.createConfetti();
  }

  createConfetti(): void {
    const colors = [
      '#ff6b6b',
      '#4ecdc4',
      '#45b7d1',
      '#96ceb4',
      '#ffeaa7',
      '#dda0dd',
      '#98d8c8',
    ];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor =
          colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9998';
        confetti.style.animation = 'confettiFall 3s linear forwards';

        document.body.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => {
          if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
          }
        }, 3000);
      }, i * 50);
    }
  }

  createCopyBurst(x: number, y: number): void {
    const colors = [
      '#ff6b6b',
      '#4ecdc4',
      '#45b7d1',
      '#96ceb4',
      '#ffeaa7',
      '#dda0dd',
      '#98d8c8',
    ];
    const burstCount = 30; // Increased for more dramatic effect
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Main burst from click position
    for (let i = 0; i < burstCount; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.backgroundColor =
          colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transform = 'translate(-50%, -50%)';

        // Random direction for each particle covering entire screen
        const angle = Math.random() * 360 * (Math.PI / 180);
        const maxDistance = Math.max(screenWidth, screenHeight) * 0.8; // Cover 80% of screen
        const distance = 100 + Math.random() * maxDistance;
        const burstX = Math.cos(angle) * distance;
        const burstY = Math.sin(angle) * distance;

        particle.style.setProperty('--burst-x', burstX + 'px');
        particle.style.setProperty('--burst-y', burstY + 'px');
        particle.style.animation = 'copyBurst 1.5s ease-out forwards';

        document.body.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 1500);
      }, i * 20); // Faster timing for more particles
    }

    // Additional bursts from random positions across the screen
    setTimeout(() => {
      for (let j = 0; j < 3; j++) {
        const randomX = Math.random() * screenWidth;
        const randomY = Math.random() * screenHeight;

        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = randomX + 'px';
            particle.style.top = randomY + 'px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor =
              colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9998';
            particle.style.transform = 'translate(-50%, -50%)';

            const angle = Math.random() * 360 * (Math.PI / 180);
            const distance = 50 + Math.random() * 200;
            const burstX = Math.cos(angle) * distance;
            const burstY = Math.sin(angle) * distance;

            particle.style.setProperty('--burst-x', burstX + 'px');
            particle.style.setProperty('--burst-y', burstY + 'px');
            particle.style.animation = 'copyBurst 1.2s ease-out forwards';

            document.body.appendChild(particle);

            setTimeout(() => {
              if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
              }
            }, 1200);
          }, i * 30);
        }
      }
    }, 200);
  }
}
