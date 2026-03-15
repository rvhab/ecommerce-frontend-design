/* =============================================
   main.js — eCommerce Home Page Interactivity
============================================= */

/* ---------- Countdown Timer ---------- */
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 4);
  target.setHours(target.getHours() + 13);
  target.setMinutes(target.getMinutes() + 34);

  const nums = document.querySelectorAll('.countdown-item .num');
  if (!nums.length) return;

  function tick() {
    const now  = new Date();
    const diff = target - now;
    if (diff <= 0) return;

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000)  / 60000);
    const s = Math.floor((diff % 60000)    / 1000);

    const vals = [d, h, m, s];
    nums.forEach((el, i) => {
      el.textContent = String(vals[i]).padStart(2, '0');
    });
  }

  tick();
  setInterval(tick, 1000);
}

/* ---------- Navbar: All Category Dropdown ---------- */
function initNavDropdown() {
  const trigger = document.querySelector('.navbar-allcat');
  if (!trigger) return;

  // Build dropdown list from sidebar items
  const sidebar = document.querySelector('.hero-sidebar');
  if (!sidebar) return;

  const dropdown = document.createElement('ul');
  dropdown.className = 'allcat-dropdown';
  dropdown.style.cssText = `
    position: absolute; top: 100%; left: 0;
    background: #fff; border: 1px solid #ddd;
    border-radius: 6px; min-width: 200px;
    box-shadow: 0 4px 16px rgba(0,0,0,.12);
    z-index: 999; display: none; padding: 6px 0;
    list-style: none;
  `;

  sidebar.querySelectorAll('li a').forEach(a => {
    const li = document.createElement('li');
    const clone = a.cloneNode(true);
    clone.style.cssText = 'display:block; padding:8px 16px; font-size:13px; color:#444; transition:background .15s;';
    clone.addEventListener('mouseenter', () => clone.style.background = '#EBF3FF');
    clone.addEventListener('mouseleave', () => clone.style.background = '');
    li.appendChild(clone);
    dropdown.appendChild(li);
  });

  const wrapper = trigger.parentElement;
  wrapper.style.position = 'relative';
  wrapper.appendChild(dropdown);

  trigger.addEventListener('click', () => {
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  });

  document.addEventListener('click', e => {
    if (!trigger.contains(e.target)) dropdown.style.display = 'none';
  });
}

/* ---------- Product card hover (border highlight) ---------- */
function initProductCards() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.style.borderColor = '#0D6EFD');
    card.addEventListener('mouseleave', () => card.style.borderColor = '');
  });
}

/* ---------- Search bar: clear on focus ---------- */
function initSearchBar() {
  const input = document.querySelector('.search-bar input');
  if (!input) return;
  input.addEventListener('focus', () => {
    input.parentElement.style.borderColor = '#0D6EFD';
  });
  input.addEventListener('blur', () => {
    input.parentElement.style.borderColor = '#ddd';
  });
}

/* ---------- Newsletter form ---------- */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      alert('Thanks for subscribing!');
      input.value = '';
    }
  });

  // Wrap in form tag behaviour via button click
  const btn = form.querySelector('button');
  if (btn) {
    btn.addEventListener('click', () => {
      const input = form.querySelector('input');
      if (input && input.value.trim()) {
        alert('Thanks for subscribing with: ' + input.value);
        input.value = '';
      }
    });
  }
}

/* ---------- Quote form ---------- */
function initQuoteForm() {
  const btn = document.querySelector('.quote-right .btn-primary');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const item = document.querySelector('.quote-right input[placeholder="What item you need?"]');
    if (item && item.value.trim()) {
      alert('Inquiry sent for: ' + item.value);
    } else {
      alert('Please enter the item you need.');
    }
  });
}

/* ---------- Init all ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initNavDropdown();
  initProductCards();
  initSearchBar();
  initNewsletter();
  initQuoteForm();
});
