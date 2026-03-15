/* page2-listing.js */

document.addEventListener('DOMContentLoaded', () => {

  const productList = document.getElementById('productList');
  const gridBtn = document.getElementById('gridViewBtn');
  const listBtn = document.getElementById('listViewBtn');

  /* Start in grid view to match design */
  productList.classList.add('grid-view');

  /* View toggle */
  gridBtn.addEventListener('click', () => {
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
    productList.classList.add('grid-view');
  });

  listBtn.addEventListener('click', () => {
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
    productList.classList.remove('grid-view');
  });

  /* Filter tag remove */
  document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.style.opacity = '0';
      tag.style.transform = 'scale(0.8)';
      tag.style.transition = 'all .2s';
      setTimeout(() => tag.remove(), 200);
    });
  });

  /* Clear all filters */
  const clearBtn = document.querySelector('.clear-all-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(tag => tag.remove());
      document.querySelectorAll('.filter-check input').forEach(inp => inp.checked = false);
    });
  }

  /* Filter group collapse */
  document.querySelectorAll('.filter-group-title').forEach(title => {
    title.addEventListener('click', () => {
      title.classList.toggle('collapsed');
    });
  });

  /* Wishlist toggle */
  document.querySelectorAll('.wish-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('wished');
    });
  });

  /* Pagination */
  document.querySelectorAll('.page-btn:not(.arrow)').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.page-btn:not(.arrow)').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelector('.listing-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

});