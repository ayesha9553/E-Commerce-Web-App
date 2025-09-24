// Login page JavaScript with extreme animations
document.addEventListener('DOMContentLoaded', function() {
  setupFormToggle();
  setupFormAnimations();
  setupFormSubmission();
  setupAdvancedEffects();
  createFloatingElements();
});

function setupFormToggle() {
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const forms = document.querySelectorAll('.login-form');
  const indicator = document.querySelector('.toggle-indicator');
  
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const formType = btn.dataset.form;
      
      // Update active states
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Move indicator
      if (formType === 'register') {
        indicator.classList.add('move-right');
      } else {
        indicator.classList.remove('move-right');
      }
      
      // Switch forms with advanced animation
      forms.forEach(form => {
        form.classList.remove('active');
        if (form.id === formType + 'Form') {
          setTimeout(() => {
            form.classList.add('active');
            animateFormInputs(form);
          }, 200);
        }
      });
    });
  });
}

function animateFormInputs(form) {
  const inputs = form.querySelectorAll('.input-container');
  inputs.forEach((input, index) => {
    input.style.opacity = '0';
    input.style.transform = 'translateY(30px) rotateX(45deg)';
    
    setTimeout(() => {
      input.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      input.style.opacity = '1';
      input.style.transform = 'translateY(0) rotateX(0deg)';
    }, index * 100);
  });
}

function setupFormAnimations() {
  const inputs = document.querySelectorAll('input');
  
  inputs.forEach(input => {
    // Enhanced focus animations
    input.addEventListener('focus', (e) => {
      const container = e.target.closest('.input-container');
      container.style.transform = 'translateY(-5px) scale(1.02)';
      container.style.filter = 'drop-shadow(0 10px 20px rgba(138, 43, 226, 0.3))';
      
      // Create focus particles
      createFocusParticles(container);
    });
    
    input.addEventListener('blur', (e) => {
      const container = e.target.closest('.input-container');
      container.style.transform = 'translateY(0) scale(1)';
      container.style.filter = 'none';
    });
    
    // Typing animation
    input.addEventListener('input', (e) => {
      const floatingLabel = e.target.parentNode.querySelector('.floating-label');
      floatingLabel.style.animation = 'labelPulse 0.3s ease';
      
      setTimeout(() => {
        floatingLabel.style.animation = 'labelFloat 3s ease-in-out infinite';
      }, 300);
    });
  });
}

function createFocusParticles(container) {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, #8a2be2, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: focusParticleFloat 2s ease-out forwards;
      `;
      
      container.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 2000);
    }, i * 100);
  }
}

function setupFormSubmission() {
  const forms = document.querySelectorAll('.login-form');
  
  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('.submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');
      
      // Loading animation
      btnText.textContent = 'Processing...';
      btnIcon.textContent = '⏳';
      submitBtn.disabled = true;
      
      // Add submission effect
      submitBtn.style.animation = 'submitPulse 1s ease-in-out infinite';
      
      // Create submission particles
      createSubmissionEffect(submitBtn);
      
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success animation
      showSuccessAnimation();
    });
  });
}

function createSubmissionEffect(button) {
  const colors = ['#8a2be2', '#4b0082', '#9370db', '#dda0dd'];
  
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: ${colors[i % colors.length]};
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: submissionParticle 2s ease-out forwards;
        left: 50%;
        top: 60%;
      `;
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 2000);
    }, i * 50);
  }
}

function showSuccessAnimation() {
  const overlay = document.getElementById('successOverlay');
  overlay.style.display = 'flex';
  
  // Create celebration effect
  createCelebrationExplosion();
  
  // Redirect after animation
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 4000);
}

function createCelebrationExplosion() {
  const colors = ['#8a2be2', '#4b0082', '#9370db', '#dda0dd', '#fff'];
  
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        left: 50%;
        top: 50%;
        animation: celebrationExplosion 3s ease-out forwards;
      `;
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 3000);
    }, i * 30);
  }
}

function setupAdvancedEffects() {
  // Mouse trail effect
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) {
      createMouseTrail(e.clientX, e.clientY);
    }
  });
  
  // Parallax effect for cosmic elements
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const particles = document.querySelectorAll('.cosmic-particles .particle');
    particles.forEach((particle, index) => {
      const speed = 10 + (index * 5);
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      particle.style.transform += ` translate(${x}px, ${y}px)`;
    });
    
    // Card tilt effect
    const card = document.querySelector('.login-card');
    const tiltX = (mouseY - 0.5) * 10;
    const tiltY = (mouseX - 0.5) * -10;
    
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  
  // Dynamic background color shifting
  let hue = 0;
  setInterval(() => {
    hue = (hue + 1) % 360;
    document.querySelector('.nebula-layer').style.filter = `hue-rotate(${hue}deg)`;
  }, 100);
}

function createMouseTrail(x, y) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 6px;
    height: 6px;
    background: radial-gradient(circle, #8a2be2, transparent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 999;
    left: ${x}px;
    top: ${y}px;
    animation: trailFade 1.5s ease-out forwards;
  `;
  
  document.body.appendChild(trail);
  
  setTimeout(() => {
    if (trail.parentNode) {
      trail.parentNode.removeChild(trail);
    }
  }, 1500);
}

function createFloatingElements() {
  // Create floating geometric shapes
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createFloatingShape();
    }, i * 2000);
  }
  
  // Regenerate floating elements
  setInterval(() => {
    createFloatingShape();
  }, 8000);
}

function createFloatingShape() {
  const shapes = ['◆', '▲', '●', '■', '✦'];
  const shape = document.createElement('div');
  
  shape.style.cssText = `
    position: fixed;
    font-size: ${Math.random() * 20 + 10}px;
    color: rgba(138, 43, 226, ${Math.random() * 0.5 + 0.2});
    pointer-events: none;
    z-index: 1;
    left: ${Math.random() * 100}vw;
    top: 100vh;
    animation: floatingShapeRise ${Math.random() * 10 + 15}s linear forwards;
  `;
  
  shape.textContent = shapes[Math.floor(Math.random() * shapes.length)];
  document.body.appendChild(shape);
  
  setTimeout(() => {
    if (shape.parentNode) {
      shape.parentNode.removeChild(shape);
    }
  }, 25000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes labelPulse {
    0%, 100% { transform: translateY(-50%) scale(1); }
    50% { transform: translateY(-50%) scale(1.2); }
  }
  
  @keyframes focusParticleFloat {
    to {
      transform: translateY(-30px) scale(0);
      opacity: 0;
    }
  }
  
  @keyframes submitPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  @keyframes submissionParticle {
    to {
      transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(0);
      opacity: 0;
    }
  }
  
  @keyframes celebrationExplosion {
    to {
      transform: translate(${Math.random() * 800 - 400}px, ${Math.random() * 800 - 400}px) scale(0);
      opacity: 0;
    }
  }
  
  @keyframes trailFade {
    to {
      transform: scale(0);
      opacity: 0;
    }
  }
  
  @keyframes floatingShapeRise {
    to {
      transform: translateY(-100vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Social login handlers
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.animation = 'socialBtnClick 0.3s ease';
    setTimeout(() => {
      btn.style.animation = '';
    }, 300);
  });
});

// Add social button click animation
const socialStyle = document.createElement('style');
socialStyle.textContent = `
  @keyframes socialBtnClick {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(0.95); }
  }
`;
document.head.appendChild(socialStyle);
