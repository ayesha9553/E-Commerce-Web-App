// About page JavaScript with advanced animations
document.addEventListener('DOMContentLoaded', function() {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);

  // Observe story cards
  document.querySelectorAll('.story-card').forEach(card => {
    observer.observe(card);
  });

  // Parallax effect for floating shapes
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
      const speed = 0.5 + (index * 0.1);
      shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
  });

  // Mouse movement parallax
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    document.querySelectorAll('.shape').forEach((shape, index) => {
      const speed = 10 + (index * 5);
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      shape.style.transform += ` translate(${x}px, ${y}px)`;
    });
  });

  // Stagger animation for team members
  const teamMembers = document.querySelectorAll('.team-member');
  teamMembers.forEach((member, index) => {
    member.style.animationDelay = `${index * 0.2}s`;
  });

  // Dynamic color changing for navigation
  let colorIndex = 0;
  const colors = ['#ff6b6b', '#ffa726', '#ff7043', '#ff5722'];
  
  setInterval(() => {
    const navLogo = document.querySelector('.nav-logo');
    if (navLogo) {
      navLogo.style.color = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;
    }
  }, 2000);
});
