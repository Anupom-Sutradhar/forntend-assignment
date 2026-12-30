const menu = document.querySelector('.menu');
const links = document.getElementById('links');

function setMenu(open) {
  if (!menu || !links) return;
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
}

if (menu && links) {
  menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });
}

const cartDialog = document.getElementById('cart-dialog');
const openCartButton = document.getElementById('open-cart');
const closeCartButton = document.getElementById('close-cart');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const countEl = document.getElementById('count');
const toast = document.getElementById('toast');
const checkoutButton = document.getElementById('checkout-button');
const checkoutNote = document.getElementById('checkout-note');
const cartStorageKey = 'miso-cart-v1';
let toastTimer;
let cart = [];

try {
  const storedCart = JSON.parse(localStorage.getItem(cartStorageKey));
  if (Array.isArray(storedCart)) cart = storedCart;
} catch (_) {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (_) {}
}

function formatPrice(value) {
  return `৳ ${Number(value).toLocaleString('en-BD')}`;
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2400);
}

function cartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function renderCart() {
  if (countEl) countEl.textContent = String(cartQuantity());
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(cartSubtotal());
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <article class="cart-item" data-cart-id="${item.id}">
        <img src="${item.image}" alt="" width="72" height="72">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)}</p>
          <div class="quantity-control" aria-label="Quantity for ${item.name}">
            <button type="button" data-action="decrease" aria-label="Decrease ${item.name} quantity">&minus;</button>
            <span aria-live="polite">${item.quantity}</span>
            <button type="button" data-action="increase" aria-label="Increase ${item.name} quantity">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-action="remove" aria-label="Remove ${item.name}">Remove</button>
      </article>
    `).join('');
  }

  if (checkoutButton) checkoutButton.disabled = cart.length === 0;
}

function openCart() {
  if (!cartDialog) return;
  renderCart();
  if (typeof cartDialog.showModal === 'function') {
    cartDialog.showModal();
  } else {
    cartDialog.setAttribute('open', '');
  }
}

function closeCart() {
  if (!cartDialog) return;
  if (typeof cartDialog.close === 'function') {
    cartDialog.close();
  } else {
    cartDialog.removeAttribute('open');
  }
}

if (openCartButton) openCartButton.addEventListener('click', openCart);
if (closeCartButton) closeCartButton.addEventListener('click', closeCart);
if (cartDialog) {
  cartDialog.addEventListener('click', event => {
    if (event.target === cartDialog) closeCart();
  });
}

document.querySelectorAll('.product-card').forEach(card => {
  const button = card.querySelector('.add');
  if (!button) return;

  button.addEventListener('click', () => {
    const id = card.dataset.id;
    const existing = cart.find(item => item.id === id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id,
        name: card.dataset.name,
        price: Number(card.dataset.price),
        image: card.querySelector('img')?.getAttribute('src') || '',
        quantity: 1
      });
    }
    saveCart();
    renderCart();
    showToast(`${card.dataset.name} added to cart`);
  });
});

if (cartItemsEl) {
  cartItemsEl.addEventListener('click', event => {
    const actionButton = event.target.closest('[data-action]');
    const itemEl = event.target.closest('[data-cart-id]');
    if (!actionButton || !itemEl) return;

    const id = itemEl.dataset.cartId;
    const item = cart.find(product => product.id === id);
    if (!item) return;

    if (actionButton.dataset.action === 'increase') item.quantity += 1;
    if (actionButton.dataset.action === 'decrease') {
      item.quantity -= 1;
      if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
    }
    if (actionButton.dataset.action === 'remove') {
      cart = cart.filter(product => product.id !== id);
      showToast(`${item.name} removed from cart`);
    }

    saveCart();
    renderCart();
  });
}

if (checkoutButton) {
  checkoutButton.addEventListener('click', () => {
    if (checkoutNote) checkoutNote.textContent = 'Demo only: no payment or order has been processed.';
  });
}

const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterFeedback = document.getElementById('newsletter-feedback');

if (newsletterForm && newsletterEmail && newsletterFeedback) {
  newsletterForm.addEventListener('submit', event => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) {
      newsletterFeedback.textContent = 'Enter your email address.';
      newsletterFeedback.className = 'form-feedback error';
      newsletterEmail.focus();
      return;
    }
    if (!newsletterEmail.checkValidity()) {
      newsletterFeedback.textContent = 'Enter a valid email address.';
      newsletterFeedback.className = 'form-feedback error';
      newsletterEmail.focus();
      return;
    }
    newsletterFeedback.textContent = 'Thanks. Your email has been recorded for this demo.';
    newsletterFeedback.className = 'form-feedback success';
    newsletterForm.reset();
  });
}

const navLinks = document.querySelectorAll('#links a[href^="#"]');
const observedSections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
      if (link.getAttribute('href') === `#${visible.target.id}`) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-20% 0px -65%', threshold: [0.1, 0.35] });

  observedSections.forEach(section => sectionObserver.observe(section));
}

renderCart();
