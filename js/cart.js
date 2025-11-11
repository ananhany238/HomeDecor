document.addEventListener('DOMContentLoaded', () => {
  const cartToggle = document.getElementById('cart-toggle');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const closeCart = document.getElementById('close-cart');
  const cartItemsContainer = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  const cartBadge = document.querySelector('.cart-badge');

  function getCart() {
    return JSON.parse(localStorage.getItem('Gleam&Gild_cart') || '[]');
  }

  function saveCart(cart) {
    localStorage.setItem('Gleam&Gild_cart', JSON.stringify(cart));
  }

  function renderCart() {
    const cart = getCart();
    cartItemsContainer.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty.</p>';
    } else {
      cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
          <div>
            <h6 class="mb-1">${item.name}</h6>
            <small>$${item.price} × ${item.qty}</small>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-sm btn-outline-secondary minus-btn" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary plus-btn" data-id="${item.id}">+</button>
            <button class="btn btn-sm btn-danger remove-btn" data-id="${item.id}">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        `;
        cartItemsContainer.appendChild(itemDiv);
      });
    }

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    totalEl.textContent = `$${subtotal.toFixed(2)}`;
    cartBadge.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  }

  cartItemsContainer.addEventListener('click', e => {
    const id = parseInt(e.target.dataset.id);
    if (!id) return;

    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (e.target.classList.contains('plus-btn')) item.qty++;
    if (e.target.classList.contains('minus-btn')) {
      if (item.qty > 1) item.qty--;
      else cart = cart.filter(i => i.id !== id);
    }
    if (e.target.classList.contains('remove-btn') || e.target.closest('.remove-btn')) {
      cart = cart.filter(i => i.id !== id);
    }

    saveCart(cart);
    renderCart();
  });

  if (cartToggle) {
    cartToggle.addEventListener('click', e => {
      e.preventDefault();
      renderCart();
      cartSidebar.classList.add('open');
      cartOverlay.classList.add('show');
    });
  }

  if (closeCart) closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
  });

  if (cartOverlay) cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
  });

  document.addEventListener('cartUpdated', renderCart);
  renderCart();
});
