// Products page JavaScript with advanced animations
let allProducts = [];
let filteredProducts = [];

// Enhanced product data
const productsData = [
  { id: 1, name: "Premium Wireless Headphones", price: 199.99, category: "electronics", icon: "🎧", description: "High-quality wireless headphones with noise cancellation and premium sound." },
  { id: 2, name: "Smart Fitness Watch", price: 299.99, category: "electronics", icon: "⌚", description: "Advanced fitness tracking with heart rate monitoring and GPS." },
  { id: 3, name: "Bluetooth Speaker Pro", price: 89.99, category: "electronics", icon: "🔊", description: "Portable speaker with 360-degree sound and waterproof design." },
  { id: 4, name: "Gaming Mouse Elite", price: 79.99, category: "accessories", icon: "🖱️", description: "High-precision gaming mouse with customizable RGB lighting." },
  { id: 5, name: "USB-C Cable Premium", price: 24.99, category: "accessories", icon: "🔌", description: "Fast charging cable with durable braided design and lifetime warranty." },
  { id: 6, name: "Phone Case Luxury", price: 49.99, category: "accessories", icon: "📱", description: "Premium leather case with card slots and magnetic closure." },
  { id: 7, name: "Laptop Stand Pro", price: 129.99, category: "premium", icon: "💻", description: "Ergonomic aluminum laptop stand with adjustable height and cooling." },
  { id: 8, name: "Wireless Charger Deluxe", price: 69.99, category: "premium", icon: "⚡", description: "Fast wireless charging pad with premium materials and LED indicators." },
  { id: 9, name: "Mechanical Keyboard", price: 159.99, category: "premium", icon: "⌨️", description: "Professional mechanical keyboard with tactile switches and backlighting." }
];

document.addEventListener('DOMContentLoaded', function() {
  allProducts = productsData;
  filteredProducts = allProducts;
  
  // Show loading spinner
  document.getElementById('loadingSpinner').style.display = 'block';
  
  // Simulate loading delay for dramatic effect
  setTimeout(() => {
    document.getElementById('loadingSpinner').style.display = 'none';
    renderProducts();
    setupFilterButtons();
    setupIntersectionObserver();
  }, 1500);
  
  setupModalHandlers();
  setupParticleAnimation();
});

function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  productsGrid.innerHTML = '';
  
  filteredProducts.forEach((product, index) => {
    const productCard = createProductCard(product, index);
    productsGrid.appendChild(productCard);
  });
  
  // Trigger animations with stagger
  setTimeout(() => {
    document.querySelectorAll('.product-card').forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate');
      }, index * 100);
    });
  }, 100);
}

function createProductCard(product, index) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.category = product.category;
  
  card.innerHTML = `
    <div class="product-image">${product.icon}</div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <div class="product-category">${product.category}</div>
      <div class="product-price">$${product.price}</div>
      <div class="product-actions">
        <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        <button class="btn-secondary" onclick="openModal(${product.id})">Details</button>
      </div>
    </div>
  `;
  
  // Add click handler for card
  card.addEventListener('click', (e) => {
    if (!e.target.classList.contains('btn-primary') && !e.target.classList.contains('btn-secondary')) {
      openModal(product.id);
    }
  });
  
  return card;
}

function setupFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      e.target.classList.add('active');
      
      // Filter products
      const filter = e.target.dataset.filter;
      filterProducts(filter);
    });
  });
}

function filterProducts(filter) {
  if (filter === 'all') {
    filteredProducts = allProducts;
  } else {
    filteredProducts = allProducts.filter(product => product.category === filter);
  }
  
  // Animate out current products
  const currentCards = document.querySelectorAll('.product-card');
  currentCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(50px) scale(0.8)';
    }, index * 50);
  });
  
  // Render new products after animation
  setTimeout(() => {
    renderProducts();
  }, currentCards.length * 50 + 200);
}

function setupIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
  });
}

function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
  
  // Add visual feedback
  showNotification(`${product.name} added to cart! 🛒`, 'success');
  
  // Add bouncing animation to the button
  const buttons = document.querySelectorAll(`[onclick="addToCart(${productId})"]`);
  buttons.forEach(button => {
    button.style.animation = 'bounce 0.6s ease';
    setTimeout(() => {
      button.style.animation = '';
    }, 600);
  });
}

function openModal(productId) {
  const product = allProducts.find(p => p.id === productId);
  const modal = document.getElementById('productModal');
  
  // Populate modal content
  document.getElementById('modalImage').src = `https://via.placeholder.com/300x300/${getColorByCategory(product.category)}/ffffff?text=${product.icon}`;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalPrice').textContent = `$${product.price}`;
  document.getElementById('modalDescription').textContent = product.description;
  
  // Set up add to cart button
  document.getElementById('modalAddToCart').onclick = () => {
    addToCart(productId);
    closeModal();
  };
  
  // Show modal
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function setupModalHandlers() {
  const modal = document.getElementById('productModal');
  const closeBtn = document.querySelector('.modal-close');
  
  closeBtn.addEventListener('click', closeModal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

function getColorByCategory(category) {
  const colors = {
    electronics: '1dd1a1',
    accessories: '10ac84',
    premium: '00d2d3'
  };
  return colors[category] || '1dd1a1';
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? 'linear-gradient(135deg, #1dd1a1, #10ac84)' : 'linear-gradient(135deg, #ff6b6b, #ffa726)'};
    color: white;
    padding: 15px 25px;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    z-index: 3000;
    animation: slideInRight 0.5s ease-out;
    font-weight: 600;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  `;
  notification.textContent = message;
  
  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes bounce {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideInRight 0.5s ease-out reverse';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 500);
  }, 3000);
}

function setupParticleAnimation() {
  // Create dynamic particles
  const particlesContainer = document.querySelector('.particles-container');
  
  setInterval(() => {
    if (document.querySelectorAll('.particle').length < 10) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particlesContainer.appendChild(particle);
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 8000);
    }
  }, 1000);
}

// Mouse parallax effect
document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  
  document.querySelectorAll('.product-card').forEach((card, index) => {
    const speed = 5 + (index % 3) * 2;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    
    card.style.transform += ` translate(${x}px, ${y}px)`;
  });
});
