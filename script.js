let products = [];
let cart = [];

// Fetch products from backend with loading animation
fetch('/api/products')
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts();
  })
  .catch(error => {
    console.error('Error fetching products:', error);
  });

function renderProducts() {
  const productsDiv = document.getElementById('products');
  productsDiv.innerHTML = '';
  
  products.forEach((product, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.style.animationDelay = `${index * 0.1}s`;
    div.innerHTML = `
      <img src="https://via.placeholder.com/120x120/667eea/ffffff?text=${product.name}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/120x120/cccccc/ffffff?text=No+Image'">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})" class="add-to-cart-btn">
        ➕ Add to Cart
      </button>
    `;
    productsDiv.appendChild(div);
    
    // Add stagger animation
    setTimeout(() => {
      div.style.opacity = '1';
      div.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (product) {
    cart.push(product);
    renderCart();
    
    // Add success animation
    showNotification(`${product.name} added to cart! 🎉`);
  }
}

function renderCart() {
  const cartDiv = document.getElementById('cart');
  cartDiv.innerHTML = '';
  
  if (cart.length === 0) {
    cartDiv.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">Your cart is empty 🛒</p>';
    return;
  }
  
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span><strong>${item.name}</strong> - $${item.price}</span>
      <button onclick="removeFromCart(${idx})" title="Remove from cart">🗑️ Remove</button>
    `;
    cartDiv.appendChild(div);
  });
  
  // Add total price
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
  const totalDiv = document.createElement('div');
  totalDiv.style.textAlign = 'center';
  totalDiv.style.fontSize = '1.2rem';
  totalDiv.style.fontWeight = 'bold';
  totalDiv.style.marginTop = '15px';
  totalDiv.style.color = '#667eea';
  totalDiv.innerHTML = `Total: $${total.toFixed(2)}`;
  cartDiv.appendChild(totalDiv);
}

function removeFromCart(index) {
  const removedItem = cart[index];
  cart.splice(index, 1);
  renderCart();
  showNotification(`${removedItem.name} removed from cart 🗑️`);
}

function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #48bb78, #38a169);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    z-index: 1000;
    animation: slideInNotification 0.3s ease-out;
    font-weight: 600;
  `;
  notification.textContent = message;
  
  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInNotification {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideInNotification 0.3s ease-out reverse';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Enhanced checkout with animation
document.getElementById('checkoutBtn').onclick = function() {
  if (cart.length === 0) {
    showNotification('Your cart is empty! Add some items first 🛒');
    return;
  }
  
  // Add loading state to button
  const btn = this;
  const originalText = btn.innerHTML;
  btn.innerHTML = '⏳ Processing...';
  btn.disabled = true;
  
  fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cart })
  })
    .then(res => res.json())
    .then(data => {
      showNotification(`${data.message} 🎉`);
      cart = [];
      renderCart();
    })
    .catch(error => {
      showNotification('Checkout failed. Please try again. ❌');
      console.error('Checkout error:', error);
    })
    .finally(() => {
      // Restore button
      btn.innerHTML = originalText;
      btn.disabled = false;
    });
};

// Add smooth scrolling and initial animations
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Initial cart render
  renderCart();
});
