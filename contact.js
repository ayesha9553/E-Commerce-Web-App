// Contact page JavaScript with advanced animations
document.addEventListener('DOMContentLoaded', function() {
  setupFormAnimations();
  setupScrollAnimations();
  setupFormSubmission();
  setupAdvancedEffects();
});

function setupFormAnimations() {
  const formInputs = document.querySelectorAll('input, select, textarea');
  
  formInputs.forEach(input => {
    // Add focus animations
    input.addEventListener('focus', (e) => {
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = '0 10px 30px rgba(240, 147, 251, 0.3)';
    });
    
    input.addEventListener('blur', (e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
    });
    
    // Add typing animation
    input.addEventListener('input', (e) => {
      e.target.style.animation = 'inputGlow 0.3s ease';
      setTimeout(() => {
        e.target.style.animation = '';
      }, 300);
    });
  });
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);
  
  // Observe contact cards with stagger animation
  const contactCards = document.querySelectorAll('.contact-card');
  contactCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
  });
}

function setupFormSubmission() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.querySelector('.submit-btn');
  const btnText = document.querySelector('.btn-text');
  const btnLoader = document.querySelector('.btn-loader');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    submitBtn.disabled = true;
    
    // Add form submission animation
    form.style.animation = 'formSubmit 0.5s ease';
    
    // Simulate form submission delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset button
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
    submitBtn.disabled = false;
    form.style.animation = '';
    
    // Show success modal
    showSuccessModal();
    
    // Reset form with animation
    setTimeout(() => {
      form.reset();
      animateFormReset();
    }, 1000);
  });
}

function showSuccessModal() {
  const modal = document.getElementById('successModal');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Add celebration effect
  createCelebrationEffect();
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  modal.style.animation = 'modalFadeIn 0.4s ease-out reverse';
  
  setTimeout(() => {
    modal.style.display = 'none';
    modal.style.animation = '';
    document.body.style.overflow = 'auto';
  }, 400);
}

function animateFormReset() {
  const formGroups = document.querySelectorAll('.form-group');
  formGroups.forEach((group, index) => {
    setTimeout(() => {
      group.style.animation = 'resetPulse 0.4s ease';
      setTimeout(() => {
        group.style.animation = '';
      }, 400);
    }, index * 100);
  });
}

function createCelebrationEffect() {
  const colors = ['#f093fb', '#667eea', '#764ba2', '#ff6b6b'];
  
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      createConfetti(colors[i % colors.length]);
    }, i * 100);
  }
}

function createConfetti(color) {
  const confetti = document.createElement('div');
  confetti.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: ${color};
    border-radius: 50%;
    pointer-events: none;
    z-index: 4000;
    animation: confettiFall 3s ease-out forwards;
    left: ${Math.random() * 100}vw;
    top: -10px;
  `;
  
  document.body.appendChild(confetti);
  
  // Remove confetti after animation
  setTimeout(() => {
    if (confetti.parentNode) {
      confetti.parentNode.removeChild(confetti);
    }
  }, 3000);
}

function setupAdvancedEffects() {
  // Parallax effect for aurora background
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const auroraLayers = document.querySelectorAll('.aurora-layer');
    
    auroraLayers.forEach((layer, index) => {
      const speed = 0.1 + (index * 0.05);
      layer.style.transform = `translateX(-50%) translateY(-50%) rotate(${scrolled * speed}deg)`;
    });
  });
  
  // Mouse movement effect
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Move contact cards slightly based on mouse position
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((card, index) => {
      const speed = 5 + (index * 2);
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      card.style.transform += ` translate(${x}px, ${y}px)`;
    });
    
    // Create trailing effect
    if (Math.random() > 0.95) {
      createMouseTrail(e.clientX, e.clientY);
    }
  });
  
  // Dynamic color changing for icons
  setInterval(() => {
    const icons = document.querySelectorAll('.contact-icon');
    icons.forEach(icon => {
      const colors = ['#f093fb', '#667eea', '#764ba2', '#ff6b6b'];
      icon.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
    });
  }, 3000);
  
  // Add floating animation to form
  const form = document.querySelector('.contact-form-container');
  let floatDirection = 1;
  
  setInterval(() => {
    floatDirection *= -1;
    form.style.transform = `translateY(${floatDirection * 5}px)`;
  }, 2000);
}

function createMouseTrail(x, y) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 4px;
    height: 4px;
    background: radial-gradient(circle, #f093fb, #667eea);
    border-radius: 50%;
    pointer-events: none;
    z-index: 999;
    left: ${x}px;
    top: ${y}px;
    animation: trailFade 1s ease-out forwards;
  `;
  
  document.body.appendChild(trail);
  
  setTimeout(() => {
    if (trail.parentNode) {
      trail.parentNode.removeChild(trail);
    }
  }, 1000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes inputGlow {
    0%, 100% { box-shadow: 0 0 5px rgba(240, 147, 251, 0.5); }
    50% { box-shadow: 0 0 20px rgba(240, 147, 251, 0.8); }
  }
  
  @keyframes formSubmit {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(0.98); }
  }
  
  @keyframes resetPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
  }
  
  @keyframes confettiFall {
    to {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
  
  @keyframes trailFade {
    0% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0);
    }
  }
`;
document.head.appendChild(style);

// Form validation with visual feedback
function validateForm() {
  const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#ff6b6b';
      input.style.animation = 'shake 0.5s ease-in-out';
      isValid = false;
      
      setTimeout(() => {
        input.style.animation = '';
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      }, 500);
    }
  });
  
  return isValid;
}

// Add shake animation for validation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);
