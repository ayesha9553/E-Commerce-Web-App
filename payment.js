// Payment Page - Cyberpunk/Neon JavaScript with Extreme Animations

// Cyberpunk canvas background
class CyberpunkBackground {
  constructor() {
    this.canvas = document.getElementById('cyberpunkCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();
    this.particles = [];
    this.maxParticles = 100;
    this.connections = [];
    
    this.initParticles();
    this.animate();
    
    window.addEventListener('resize', () => this.resizeCanvas());
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  initParticles() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        color: this.getRandomColor(),
        life: Math.random() * 100
      });
    }
  }
  
  getRandomColor() {
    const colors = ['#00ffff', '#ff0080', '#80ff00', '#ffff00'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  animate() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Update and draw particles
    this.particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life--;
      
      // Boundary check
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      // Reset particle if life is over
      if (particle.life <= 0) {
        particle.x = Math.random() * this.canvas.width;
        particle.y = Math.random() * this.canvas.height;
        particle.life = Math.random() * 100;
        particle.color = this.getRandomColor();
      }
      
      // Draw particle
      this.ctx.fillStyle = particle.color;
      this.ctx.globalAlpha = particle.life / 100;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fill();
      
      // Draw connections
      this.particles.slice(index + 1).forEach(otherParticle => {
        const distance = Math.sqrt(
          Math.pow(particle.x - otherParticle.x, 2) + 
          Math.pow(particle.y - otherParticle.y, 2)
        );
        
        if (distance < 100) {
          this.ctx.strokeStyle = particle.color;
          this.ctx.globalAlpha = (100 - distance) / 100 * 0.3;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(otherParticle.x, otherParticle.y);
          this.ctx.stroke();
        }
      });
    });
    
    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.animate());
  }
}

// Payment form handler
class PaymentForm {
  constructor() {
    this.form = document.querySelector('.payment-form');
    this.cardNumber = document.getElementById('cardNumber');
    this.cardExpiry = document.getElementById('cardExpiry');
    this.cardCVV = document.getElementById('cardCVV');
    this.cardHolder = document.getElementById('cardHolder');
    this.submitBtn = document.getElementById('paymentSubmit');
    this.processingOverlay = document.getElementById('processingOverlay');
    this.successModal = document.getElementById('successModal');
    
    this.cardPreview = {
      number: document.querySelector('.card-number-display'),
      holder: document.querySelector('.card-holder-display'),
      expiry: document.querySelector('.card-expiry-display')
    };
    
    this.init();
  }
  
  init() {
    this.setupCardFormatting();
    this.setupCardPreview();
    this.setupPaymentMethods();
    this.setupFormSubmission();
    this.setupCardValidation();
  }
  
  setupCardFormatting() {
    // Format card number
    this.cardNumber?.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
      let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
      if (formattedValue !== e.target.value) {
        e.target.value = formattedValue;
      }
      this.updateCardType(value);
      this.createInputEffect(e.target);
    });
    
    // Format expiry date
    this.cardExpiry?.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      e.target.value = value;
      this.createInputEffect(e.target);
    });
    
    // Format CVV
    this.cardCVV?.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
      this.createInputEffect(e.target);
    });
    
    // Format cardholder name
    this.cardHolder?.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '').toUpperCase();
      this.createInputEffect(e.target);
    });
  }
  
  createInputEffect(input) {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
      position: absolute;
      width: 4px;
      height: 4px;
      background: #00ffff;
      border-radius: 50%;
      pointer-events: none;
      z-index: 1000;
      animation: sparkleEffect 0.8s ease-out forwards;
    `;
    
    const rect = input.getBoundingClientRect();
    sparkle.style.left = rect.right - 20 + 'px';
    sparkle.style.top = rect.top + rect.height / 2 + 'px';
    
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }
  
  updateCardType(number) {
    const cardTypeIndicator = document.querySelector('.card-type-indicator');
    if (!cardTypeIndicator) return;
    
    let type = '';
    if (number.startsWith('4')) type = '💳'; // Visa
    else if (number.startsWith('5')) type = '💳'; // MasterCard
    else if (number.startsWith('3')) type = '💳'; // Amex
    else type = '💳';
    
    cardTypeIndicator.textContent = type;
  }
  
  setupCardPreview() {
    this.cardNumber?.addEventListener('input', (e) => {
      const value = e.target.value || '**** **** **** ****';
      this.cardPreview.number.textContent = value;
      this.createCardGlow();
    });
    
    this.cardHolder?.addEventListener('input', (e) => {
      const value = e.target.value || 'QUANTUM HOLDER';
      this.cardPreview.holder.textContent = value;
      this.createCardGlow();
    });
    
    this.cardExpiry?.addEventListener('input', (e) => {
      const value = e.target.value || '**/**';
      this.cardPreview.expiry.textContent = value;
      this.createCardGlow();
    });
  }
  
  createCardGlow() {
    const cardPreview = document.querySelector('.card-preview');
    cardPreview.style.boxShadow = '0 10px 30px rgba(0, 255, 255, 0.5)';
    setTimeout(() => {
      cardPreview.style.boxShadow = 'none';
    }, 500);
  }
  
  setupPaymentMethods() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
      option.addEventListener('click', () => {
        paymentOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        this.createMethodSelectEffect(option);
      });
    });
  }
  
  createMethodSelectEffect(element) {
    const effect = document.createElement('div');
    effect.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(0, 255, 255, 0.3), transparent);
      border-radius: 15px;
      animation: methodSelect 0.6s ease-out;
      pointer-events: none;
    `;
    
    element.appendChild(effect);
    setTimeout(() => effect.remove(), 600);
  }
  
  setupFormSubmission() {
    this.submitBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this.processPayment();
    });
  }
  
  async processPayment() {
    if (!this.validateForm()) {
      this.showError('Please fill in all required fields correctly.');
      return;
    }
    
    this.showProcessing();
    
    // Simulate payment processing steps
    await this.simulateProcessingSteps();
    
    // Show success
    this.showSuccess();
  }
  
  validateForm() {
    const cardNumber = this.cardNumber?.value.replace(/\s/g, '');
    const expiry = this.cardExpiry?.value;
    const cvv = this.cardCVV?.value;
    const holder = this.cardHolder?.value;
    
    return cardNumber && cardNumber.length >= 13 && 
           expiry && expiry.length === 5 &&
           cvv && cvv.length >= 3 &&
           holder && holder.length > 1;
  }
  
  showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 0, 0, 0.9);
      color: #fff;
      padding: 20px 40px;
      border-radius: 10px;
      z-index: 10002;
      animation: errorShake 0.6s ease-out;
      border: 2px solid #ff0000;
    `;
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    setTimeout(() => errorDiv.remove(), 3000);
  }
  
  showProcessing() {
    this.processingOverlay.classList.add('active');
  }
  
  async simulateProcessingSteps() {
    const steps = document.querySelectorAll('.step');
    
    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      steps[i].classList.add('active');
      if (i > 0) steps[i - 1].classList.remove('active');
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  showSuccess() {
    this.processingOverlay.classList.remove('active');
    this.successModal.classList.add('active');
    this.createSuccessConfetti();
  }
  
  createSuccessConfetti() {
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
          position: fixed;
          width: 8px;
          height: 8px;
          background: ${['#00ffff', '#ff0080', '#80ff00', '#ffff00'][Math.floor(Math.random() * 4)]};
          left: ${Math.random() * 100}%;
          top: -10px;
          z-index: 10003;
          animation: confetti ${2 + Math.random() * 3}s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
      }, i * 50);
    }
  }
  
  setupCardValidation() {
    const inputs = [this.cardNumber, this.cardExpiry, this.cardCVV, this.cardHolder];
    
    inputs.forEach(input => {
      if (!input) return;
      
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      input.addEventListener('focus', () => {
        this.clearFieldValidation(input);
      });
    });
  }
  
  validateField(field) {
    let isValid = false;
    
    switch (field.id) {
      case 'cardNumber':
        isValid = field.value.replace(/\s/g, '').length >= 13;
        break;
      case 'cardExpiry':
        isValid = field.value.length === 5 && this.isValidExpiryDate(field.value);
        break;
      case 'cardCVV':
        isValid = field.value.length >= 3;
        break;
      case 'cardHolder':
        isValid = field.value.length > 1;
        break;
    }
    
    if (!isValid) {
      field.style.borderColor = '#ff0000';
      field.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.5)';
    } else {
      field.style.borderColor = '#00ff00';
      field.style.boxShadow = '0 0 10px rgba(0, 255, 0, 0.5)';
    }
  }
  
  clearFieldValidation(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
  }
  
  isValidExpiryDate(expiry) {
    const [month, year] = expiry.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    return parseInt(month) >= 1 && parseInt(month) <= 12 &&
           (parseInt(year) > currentYear || 
            (parseInt(year) === currentYear && parseInt(month) >= currentMonth));
  }
}

// Glitch text effect
class GlitchEffect {
  constructor() {
    this.initGlitchTexts();
  }
  
  initGlitchTexts() {
    const glitchElements = document.querySelectorAll('.payment-title .title-part');
    
    glitchElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        this.createGlitch(element);
      });
    });
  }
  
  createGlitch(element) {
    const originalText = element.textContent;
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let glitchCount = 0;
    
    const glitchInterval = setInterval(() => {
      let glitchedText = '';
      
      for (let i = 0; i < originalText.length; i++) {
        if (Math.random() < 0.1) {
          glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        } else {
          glitchedText += originalText[i];
        }
      }
      
      element.textContent = glitchedText;
      glitchCount++;
      
      if (glitchCount > 10) {
        clearInterval(glitchInterval);
        element.textContent = originalText;
      }
    }, 50);
  }
}

// Interactive security features
class SecurityEffects {
  constructor() {
    this.setupSecurityAnimations();
    this.monitorSecurityLevel();
  }
  
  setupSecurityAnimations() {
    const securityIndicator = document.querySelector('.security-indicator');
    const securityBadges = document.querySelectorAll('.security-badge');
    
    securityIndicator?.addEventListener('click', () => {
      this.showSecurityScan();
    });
    
    securityBadges.forEach(badge => {
      badge.addEventListener('click', () => {
        this.activateSecurityFeature(badge);
      });
    });
  }
  
  showSecurityScan() {
    const scanLine = document.createElement('div');
    scanLine.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #00ff00, transparent);
      z-index: 1001;
      animation: securityScan 2s ease-in-out;
    `;
    
    document.body.appendChild(scanLine);
    setTimeout(() => scanLine.remove(), 2000);
    
    // Show security status
    this.showSecurityStatus();
  }
  
  showSecurityStatus() {
    const statusDiv = document.createElement('div');
    statusDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0, 255, 0, 0.9);
      color: #000;
      padding: 15px 25px;
      border-radius: 10px;
      z-index: 1002;
      animation: statusSlideIn 0.5s ease-out, statusSlideOut 0.5s ease-in 2s forwards;
      font-weight: bold;
    `;
    statusDiv.textContent = '🔒 SECURITY SCAN COMPLETE - ALL SYSTEMS SECURE';
    
    document.body.appendChild(statusDiv);
    setTimeout(() => statusDiv.remove(), 3000);
  }
  
  activateSecurityFeature(badge) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(0, 255, 0, 0.5);
      animation: securityRipple 0.8s ease-out;
      transform: translate(-50%, -50%);
    `;
    
    badge.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  }
  
  monitorSecurityLevel() {
    setInterval(() => {
      const securityIcon = document.querySelector('.security-icon');
      if (securityIcon) {
        const colors = ['#00ff00', '#ffff00', '#ff8000'];
        const currentColor = colors[Math.floor(Math.random() * colors.length)];
        securityIcon.style.filter = `drop-shadow(0 0 10px ${currentColor})`;
      }
    }, 3000);
  }
}

// Order summary animations
class OrderSummary {
  constructor() {
    this.initSummaryEffects();
  }
  
  initSummaryEffects() {
    const orderItems = document.querySelectorAll('.order-item');
    const totalAmount = document.querySelector('.total-amount');
    
    orderItems.forEach((item, index) => {
      item.addEventListener('mouseenter', () => {
        this.highlightItem(item);
      });
      
      // Staggered animation on load
      setTimeout(() => {
        item.style.animation = 'itemSlideIn 0.6s ease-out forwards';
      }, index * 200);
    });
    
    // Animate total amount
    if (totalAmount) {
      this.animateCounter(totalAmount, 3959.96);
    }
  }
  
  highlightItem(item) {
    const highlight = document.createElement('div');
    highlight.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent);
      pointer-events: none;
      animation: itemHighlight 0.8s ease-out;
    `;
    
    item.style.position = 'relative';
    item.appendChild(highlight);
    setTimeout(() => highlight.remove(), 800);
  }
  
  animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    
    const counter = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      element.textContent = '$' + current.toFixed(2);
    }, 16);
  }
}

// Floating particles manager
class FloatingParticles {
  constructor() {
    this.particles = [];
    this.maxParticles = 20;
    this.createParticles();
    this.animateParticles();
  }
  
  createParticles() {
    const container = document.querySelector('.floating-elements');
    
    for (let i = 0; i < this.maxParticles; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';
      particle.style.cssText += `
        background: ${this.getRandomColor()};
        animation-delay: ${Math.random() * 10}s;
        animation-duration: ${8 + Math.random() * 8}s;
      `;
      
      container.appendChild(particle);
      this.particles.push(particle);
    }
  }
  
  getRandomColor() {
    const colors = ['#00ffff', '#ff0080', '#80ff00', '#ffff00'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  animateParticles() {
    this.particles.forEach(particle => {
      particle.addEventListener('animationiteration', () => {
        particle.style.background = this.getRandomColor();
      });
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add required CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes securityScan {
      0% { top: 0; opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }
    
    @keyframes statusSlideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes statusSlideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes securityRipple {
      0% { width: 0; height: 0; opacity: 1; }
      100% { width: 200px; height: 200px; opacity: 0; }
    }
    
    @keyframes methodSelect {
      0% { transform: scale(0); opacity: 1; }
      50% { transform: scale(1.2); opacity: 0.8; }
      100% { transform: scale(1.5); opacity: 0; }
    }
    
    @keyframes sparkleEffect {
      0% { transform: scale(0) rotate(0deg); opacity: 1; }
      100% { transform: scale(1.5) rotate(180deg); opacity: 0; }
    }
    
    @keyframes errorShake {
      0%, 100% { transform: translate(-50%, -50%); }
      25% { transform: translate(-48%, -50%); }
      75% { transform: translate(-52%, -50%); }
    }
    
    @keyframes confetti {
      0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    
    @keyframes itemSlideIn {
      from { transform: translateX(-50px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes itemHighlight {
      0% { left: -100%; }
      100% { left: 100%; }
    }
  `;
  
  document.head.appendChild(style);
  
  // Initialize all systems
  new CyberpunkBackground();
  new PaymentForm();
  new GlitchEffect();
  new SecurityEffects();
  new OrderSummary();
  new FloatingParticles();
  
  console.log('🎮 Payment Portal Initialized with Extreme Cyberpunk Effects!');
});

// Additional utility functions
function createLightningEffect() {
  const lightning = document.createElement('div');
  lightning.style.cssText = `
    position: fixed;
    top: 0;
    left: ${Math.random() * 100}%;
    width: 2px;
    height: 100vh;
    background: linear-gradient(180deg, transparent, #00ffff, transparent);
    z-index: 999;
    animation: lightningFlash 0.3s ease-out;
  `;
  
  document.body.appendChild(lightning);
  setTimeout(() => lightning.remove(), 300);
}

function createGlowPulse(element) {
  element.style.animation = 'glowPulse 2s ease-in-out infinite';
}

// Random lightning effects
setInterval(() => {
  if (Math.random() < 0.1) {
    createLightningEffect();
  }
}, 5000);

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CyberpunkBackground,
    PaymentForm,
    GlitchEffect,
    SecurityEffects
  };
}
