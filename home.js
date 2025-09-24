// Home Page - Futuristic/Cyberpunk JavaScript with Extreme Animations

// Matrix background effect
class MatrixAnimation {
  constructor() {
    this.canvas = document.getElementById('matrixCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();
    this.characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    this.fontSize = 14;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
    this.drops = [];
    
    for (let i = 0; i < this.columns; i++) {
      this.drops[i] = Math.random() * this.canvas.height;
    }
    
    this.animate();
    window.addEventListener('resize', () => this.resizeCanvas());
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  animate() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.ctx.fillStyle = '#00ffff';
    this.ctx.font = `${this.fontSize}px monospace`;
    
    for (let i = 0; i < this.drops.length; i++) {
      const char = this.characters[Math.floor(Math.random() * this.characters.length)];
      this.ctx.fillText(char, i * this.fontSize, this.drops[i]);
      
      if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0;
      }
      this.drops[i]++;
    }
    
    requestAnimationFrame(() => this.animate());
  }
}

// Quantum particle system
class QuantumParticles {
  constructor() {
    this.particles = [];
    this.maxParticles = 50;
    this.container = document.querySelector('.quantum-field');
    this.init();
  }
  
  init() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.createParticle();
    }
    this.animate();
  }
  
  createParticle() {
    const particle = document.createElement('div');
    particle.className = 'quantum-particle';
    particle.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: #00ffff;
      border-radius: 50%;
      pointer-events: none;
      animation: quantumDrift ${5 + Math.random() * 10}s linear infinite;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${0.3 + Math.random() * 0.7};
      box-shadow: 0 0 10px #00ffff;
    `;
    
    this.container.appendChild(particle);
    this.particles.push(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
        this.particles = this.particles.filter(p => p !== particle);
        this.createParticle();
      }
    }, 15000);
  }
  
  animate() {
    this.particles.forEach(particle => {
      const rect = particle.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.left > window.innerWidth) {
        particle.style.left = -particle.offsetWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
      }
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Custom cursor trail
class CursorTrail {
  constructor() {
    this.trail = [];
    this.maxTrail = 20;
    this.mouseX = 0;
    this.mouseY = 0;
    this.init();
  }
  
  init() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      document.body.style.setProperty('--mouse-x', e.clientX + 'px');
      document.body.style.setProperty('--mouse-y', e.clientY + 'px');
    });
    
    this.createTrail();
  }
  
  createTrail() {
    for (let i = 0; i < this.maxTrail; i++) {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail-dot';
      dot.style.cssText = `
        position: fixed;
        width: ${8 - i * 0.3}px;
        height: ${8 - i * 0.3}px;
        background: rgba(0, 255, 255, ${1 - i * 0.05});
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: all 0.1s ease;
      `;
      document.body.appendChild(dot);
      this.trail.push({ element: dot, x: 0, y: 0 });
    }
    
    this.animateTrail();
  }
  
  animateTrail() {
    let targetX = this.mouseX;
    let targetY = this.mouseY;
    
    this.trail.forEach((dot, index) => {
      dot.x += (targetX - dot.x) * 0.3;
      dot.y += (targetY - dot.y) * 0.3;
      dot.element.style.left = dot.x + 'px';
      dot.element.style.top = dot.y + 'px';
      
      targetX = dot.x;
      targetY = dot.y;
    });
    
    requestAnimationFrame(() => this.animateTrail());
  }
}

// Holographic button effects
class HolographicEffects {
  constructor() {
    this.initButtons();
    this.initCards();
  }
  
  initButtons() {
    document.querySelectorAll('.quantum-btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        this.createQuantumExplosion(btn);
      });
      
      btn.addEventListener('click', (e) => {
        this.createRippleEffect(e, btn);
      });
    });
    
    document.querySelectorAll('.holographic-btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        this.activateHologramScan(btn);
      });
    });
  }
  
  createQuantumExplosion(element) {
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: #fff;
        border-radius: 50%;
        pointer-events: none;
        animation: quantumExplode 0.8s ease-out forwards;
        left: 50%;
        top: 50%;
        z-index: 1000;
      `;
      
      const angle = (i / 8) * Math.PI * 2;
      particle.style.setProperty('--angle', angle + 'rad');
      element.appendChild(particle);
      
      setTimeout(() => particle.remove(), 800);
    }
  }
  
  createRippleEffect(event, element) {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      width: 0;
      height: 0;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50%;
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%);
      animation: rippleExpand 0.6s ease-out;
      pointer-events: none;
      z-index: 1;
    `;
    
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
  
  activateHologramScan(element) {
    const scanLine = document.createElement('div');
    scanLine.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #00ffff, transparent);
      animation: hologramScan 1s ease-in-out;
      pointer-events: none;
      z-index: 1;
    `;
    
    element.appendChild(scanLine);
    setTimeout(() => scanLine.remove(), 1000);
  }
  
  initCards() {
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `
          translateY(-10px) 
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg)
        `;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
      });
    });
  }
}

// Interactive navigation
class FuturisticNavigation {
  constructor() {
    this.nav = document.querySelector('.futuristic-nav');
    this.initScrollEffects();
    this.initActiveStates();
  }
  
  initScrollEffects() {
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        this.nav.style.transform = 'translateY(-100%)';
      } else {
        this.nav.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
      
      // Update nav opacity based on scroll
      const opacity = Math.min(1, currentScrollY / 100);
      this.nav.style.background = `rgba(0, 0, 0, ${0.8 * opacity})`;
    });
  }
  
  initActiveStates() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        this.createNavLaser(link);
        
        // Smooth scroll to section if exists
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }
  
  createNavLaser(element) {
    const laser = document.createElement('div');
    laser.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(45deg, transparent, rgba(0, 255, 255, 0.3), transparent);
      animation: laserSweep 0.5s ease-out;
      pointer-events: none;
      border-radius: 5px;
    `;
    
    element.appendChild(laser);
    setTimeout(() => laser.remove(), 500);
  }
}

// Product carousel
class ProductCarousel {
  constructor() {
    this.track = document.querySelector('.carousel-track');
    this.prevBtn = document.querySelector('.carousel-prev');
    this.nextBtn = document.querySelector('.carousel-next');
    this.currentIndex = 0;
    this.itemsToShow = 3;
    this.items = document.querySelectorAll('.product-preview');
    
    this.init();
  }
  
  init() {
    if (!this.track) return;
    
    this.prevBtn?.addEventListener('click', () => this.slide(-1));
    this.nextBtn?.addEventListener('click', () => this.slide(1));
    
    // Auto-scroll
    setInterval(() => {
      this.slide(1);
    }, 5000);
    
    // Touch/swipe support
    let startX = 0;
    let isDragging = false;
    
    this.track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });
    
    this.track.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
    });
    
    this.track.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) {
        this.slide(diff > 0 ? 1 : -1);
      }
      
      isDragging = false;
    });
  }
  
  slide(direction) {
    if (!this.items.length) return;
    
    this.currentIndex += direction;
    
    if (this.currentIndex >= this.items.length - this.itemsToShow + 1) {
      this.currentIndex = 0;
    } else if (this.currentIndex < 0) {
      this.currentIndex = this.items.length - this.itemsToShow;
    }
    
    const translateX = -this.currentIndex * (320); // 300px + 20px gap
    this.track.style.transform = `translateX(${translateX}px)`;
  }
}

// Floating action button
class FloatingActionButton {
  constructor() {
    this.fab = document.querySelector('.fab-main');
    this.menu = document.querySelector('.fab-menu');
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    if (!this.fab) return;
    
    this.fab.addEventListener('click', () => {
      this.toggleMenu();
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.floating-actions') && this.isOpen) {
        this.closeMenu();
      }
    });
    
    // Add functionality to menu items
    document.querySelectorAll('.fab-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleFabAction(item);
      });
    });
  }
  
  toggleMenu() {
    this.isOpen = !this.isOpen;
    this.menu.classList.toggle('active', this.isOpen);
    this.fab.style.transform = this.isOpen ? 'scale(1.1) rotate(45deg)' : 'scale(1) rotate(0deg)';
  }
  
  closeMenu() {
    this.isOpen = false;
    this.menu.classList.remove('active');
    this.fab.style.transform = 'scale(1) rotate(0deg)';
  }
  
  handleFabAction(item) {
    const action = item.dataset.action;
    
    switch(action) {
      case 'cart':
        this.showNotification('🛒 Opening Cart...');
        break;
      case 'chat':
        this.showNotification('💬 Starting Chat...');
        break;
      case 'help':
        this.showNotification('❓ Help Center...');
        break;
      case 'settings':
        this.showNotification('⚙️ Settings...');
        break;
    }
    
    this.closeMenu();
  }
  
  showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 30px;
      background: rgba(0, 255, 255, 0.9);
      color: #000;
      padding: 10px 20px;
      border-radius: 25px;
      font-weight: bold;
      z-index: 10000;
      animation: slideInRight 0.3s ease-out, slideOutRight 0.3s ease-in 2s forwards;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
  }
}

// Newsletter subscription
class NewsletterSubscription {
  constructor() {
    this.form = document.querySelector('.newsletter-form');
    this.input = document.querySelector('.newsletter-form input');
    this.button = document.querySelector('.subscribe-btn');
    
    this.init();
  }
  
  init() {
    if (!this.form) return;
    
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubscription();
    });
    
    this.input?.addEventListener('focus', () => {
      this.input.parentElement.style.borderColor = '#00ffff';
      this.input.parentElement.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3)';
    });
    
    this.input?.addEventListener('blur', () => {
      this.input.parentElement.style.borderColor = 'rgba(0, 255, 255, 0.3)';
      this.input.parentElement.style.boxShadow = 'none';
    });
  }
  
  async handleSubscription() {
    const email = this.input?.value;
    
    if (!email || !this.isValidEmail(email)) {
      this.showMessage('Please enter a valid email address', 'error');
      return;
    }
    
    this.button.style.transform = 'scale(0.95)';
    this.button.textContent = 'Subscribing...';
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    this.showMessage('Successfully subscribed to our newsletter!', 'success');
    this.createCelebration();
    
    this.input.value = '';
    this.button.textContent = 'Subscribe';
    this.button.style.transform = 'scale(1)';
  }
  
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  showMessage(message, type) {
    const messageEl = document.createElement('div');
    messageEl.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: ${type === 'success' ? 'rgba(0, 255, 0, 0.9)' : 'rgba(255, 0, 0, 0.9)'};
      color: #000;
      padding: 20px 40px;
      border-radius: 25px;
      font-weight: bold;
      z-index: 10000;
      animation: messagePopIn 0.3s ease-out, messagePopOut 0.3s ease-in 2.5s forwards;
    `;
    messageEl.textContent = message;
    
    document.body.appendChild(messageEl);
    setTimeout(() => messageEl.remove(), 3000);
  }
  
  createCelebration() {
    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${['#00ffff', '#ff00ff', '#ffff00'][Math.floor(Math.random() * 3)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
        z-index: 10000;
      `;
      
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }
  }
}

// Statistics counter animation
class StatisticsCounter {
  constructor() {
    this.counters = document.querySelectorAll('.stat-number');
    this.init();
  }
  
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });
    
    this.counters.forEach(counter => observer.observe(counter));
  }
  
  animateCounter(element) {
    const target = parseInt(element.dataset.count || element.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      
      element.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }
}

// Intersection Observer for animations
class ScrollAnimations {
  constructor() {
    this.init();
  }
  
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 1s ease-out forwards';
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all systems
  new MatrixAnimation();
  new QuantumParticles();
  new CursorTrail();
  new HolographicEffects();
  new FuturisticNavigation();
  new ProductCarousel();
  new FloatingActionButton();
  new NewsletterSubscription();
  new StatisticsCounter();
  new ScrollAnimations();
  
  // Add quantum keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes quantumDrift {
      0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translate(100vw, -100vh) rotate(360deg); opacity: 0; }
    }
    
    @keyframes quantumExplode {
      0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
      100% { 
        transform: translate(-50%, -50%) 
                   translate(calc(cos(var(--angle)) * 50px), calc(sin(var(--angle)) * 50px)) 
                   scale(1); 
        opacity: 0; 
      }
    }
    
    @keyframes rippleExpand {
      0% { width: 0; height: 0; opacity: 1; }
      100% { width: 300px; height: 300px; opacity: 0; }
    }
    
    @keyframes hologramScan {
      0% { top: 0; opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }
    
    @keyframes laserSweep {
      0% { left: -100%; opacity: 0; }
      50% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes messagePopIn {
      0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
      100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
    
    @keyframes messagePopOut {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
    }
    
    @keyframes confettiFall {
      0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    
    @keyframes statCounter {
      from { transform: scale(0.5); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;
  
  document.head.appendChild(style);
  
  // Add FAB menu items if they don't exist
  const fabMenu = document.querySelector('.fab-menu');
  if (fabMenu && !fabMenu.children.length) {
    const fabItems = [
      { icon: '🛒', action: 'cart' },
      { icon: '💬', action: 'chat' },
      { icon: '❓', action: 'help' },
      { icon: '⚙️', action: 'settings' }
    ];
    
    fabItems.forEach(item => {
      const fabItem = document.createElement('button');
      fabItem.className = 'fab-item';
      fabItem.dataset.action = item.action;
      fabItem.textContent = item.icon;
      fabMenu.appendChild(fabItem);
    });
  }
  
  // Add data attributes for statistics if they don't exist
  document.querySelectorAll('.stat-number').forEach((stat, index) => {
    if (!stat.dataset.count) {
      const values = ['10000', '500', '50', '99'];
      stat.dataset.count = values[index] || '100';
    }
  });
  
  console.log('🚀 Futuristic E-commerce Home Page Initialized!');
});

// Performance optimization
window.addEventListener('load', () => {
  // Preload critical animations
  const preloadAnimations = [
    'fadeInUp', 'hologramFlicker', 'quantumFloat', 'textShimmer'
  ];
  
  preloadAnimations.forEach(animation => {
    const dummy = document.createElement('div');
    dummy.style.animation = `${animation} 0.01s`;
    document.body.appendChild(dummy);
    setTimeout(() => dummy.remove(), 100);
  });
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MatrixAnimation,
    QuantumParticles,
    CursorTrail,
    HolographicEffects,
    FuturisticNavigation
  };
}
