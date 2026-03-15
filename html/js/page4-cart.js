/* =============================================
   page4-cart.js — Cart Page Interactivity
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Live order total calculation ---------- */
  function recalcTotal() {
    const prices = [78.99, 39.00, 170.50];
    const qtys   = Array.from(document.querySelectorAll('.qty-select')).map(s => parseInt(s.value) || 1);

    let subtotal = 0;
    qtys.forEach((q, i) => { if (prices[i]) subtotal += prices[i] * q; });

    const discount = 60;
    const tax      = 14;
    const total    = subtotal - discount + tax;

    const fmt = v => '$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const subEl = document.getElementById('subtotal');
    const totEl = document.getElementById('totalAmount');
    if (subEl) subEl.textContent = fmt(subtotal);
    if (totEl) totEl.textContent = fmt(total);
  }

  /* Qty dropdowns */
  document.querySelectorAll('.qty-select').forEach(sel => {
    sel.addEventListener('change', recalcTotal);
  });

  /* ---------- Remove item ---------- */
  document.querySelectorAll('.cart-action-btn.remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cart-item');
      if (!item) return;
      item.style.transition = 'opacity .3s, max-height .3s';
      item.style.opacity    = '0';
      item.style.overflow   = 'hidden';
      item.style.maxHeight  = item.offsetHeight + 'px';
      setTimeout(() => {
        item.style.maxHeight = '0';
        item.style.padding   = '0';
      }, 10);
      setTimeout(() => {
        item.remove();
        updateCartCount();
        recalcTotal();
      }, 350);
    });
  });

  /* Update cart title count */
  function updateCartCount() {
    const count = document.querySelectorAll('.cart-item').length;
    const title = document.querySelector('.cart-page-title');
    if (title) title.textContent = `My cart (${count})`;
  }

  /* ---------- Remove all ---------- */
  const removeAllBtn = document.querySelector('.btn-remove-all');
  if (removeAllBtn) {
    removeAllBtn.addEventListener('click', () => {
      if (!confirm('Remove all items from cart?')) return;
      document.querySelectorAll('.cart-item').forEach(item => item.remove());
      updateCartCount();
      recalcTotal();
    });
  }

  /* ---------- Coupon apply ---------- */
  const applyBtn = document.querySelector('.btn-apply');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const input = document.querySelector('.coupon-row input');
      const code  = input?.value.trim().toUpperCase();
      if (code === 'SAVE10') {
        alert('Coupon applied! 10% discount added.');
      } else if (code) {
        alert('Invalid coupon code: ' + code);
      } else {
        alert('Please enter a coupon code.');
      }
    });
  }

  /* ---------- Checkout button ---------- */
  const checkoutBtn = document.querySelector('.btn-checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Proceeding to checkout!');
    });
  }

  /* ---------- Move to cart (saved items) ---------- */
  document.querySelectorAll('.btn-move-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.saved-card');
      const name = card?.querySelector('.sc-name')?.textContent || 'item';
      alert(`"${name}" moved to cart!`);
      card?.remove();
    });
  });

  /* ---------- Save for later (cart items) ---------- */
  document.querySelectorAll('.cart-action-btn.save').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cart-item');
      if (!item) return;
      item.style.opacity = '0';
      item.style.transition = 'opacity .3s';
      setTimeout(() => { item.remove(); updateCartCount(); recalcTotal(); }, 300);
    });
  });

  /* Init total */
  recalcTotal();
});
