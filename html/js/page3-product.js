/* =============================================
   page3-product.js — Product Detail Interactivity
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Thumbnail gallery ---------- */
  const mainImg = document.getElementById('mainProductImg');
  document.querySelectorAll('.pd-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const src = thumb.querySelector('img')?.src;
      if (mainImg && src) mainImg.src = src;
    });
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  /* ---------- Save for later toggle ---------- */
  const saveBtn = document.querySelector('.save-later');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const saved = saveBtn.dataset.saved === 'true';
      saveBtn.dataset.saved = !saved;
      const svg = saveBtn.querySelector('svg');
      if (!saved) {
        svg.style.fill = '#E53935';
        svg.style.stroke = '#E53935';
        saveBtn.style.color = '#E53935';
        saveBtn.style.borderColor = '#E53935';
      } else {
        svg.style.fill = 'none';
        svg.style.stroke = 'currentColor';
        saveBtn.style.color = '';
        saveBtn.style.borderColor = '';
      }
    });
  }

  /* ---------- Price tier highlight ---------- */
  document.querySelectorAll('.price-tier').forEach(tier => {
    tier.addEventListener('click', () => {
      document.querySelectorAll('.price-tier').forEach(t => {
        t.style.background = '';
        t.querySelector('.tier-price').style.color = '';
      });
      tier.style.background = '#FFF3E0';
      tier.querySelector('.tier-price').style.color = 'var(--orange)';
    });
  });

  /* ---------- Related product hover ---------- */
  document.querySelectorAll('.related-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.style.borderColor = '#0D6EFD');
    card.addEventListener('mouseleave', () => card.style.borderColor = '');
  });

  /* ---------- Send inquiry button ---------- */
  const inquiryBtn = document.querySelector('.btn-send-inquiry');
  if (inquiryBtn) {
    inquiryBtn.addEventListener('click', () => {
      alert('Inquiry sent to supplier!');
    });
  }

});
