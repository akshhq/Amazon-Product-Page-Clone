  // ---------- IMAGE GALLERY ----------
  const thumbs = document.querySelectorAll('.thumb');
  const mainImage = document.getElementById('mainImage');
  const imgColors = ['1a1a1a','2a2a2a','3a3a3a','4a4a4a','5a5a5a'];
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const idx = thumb.dataset.img;
      mainImage.style.opacity = 0;
      setTimeout(() => {
        mainImage.src = `https://placehold.co/500x500/${imgColors[idx]}/eee?text=Sonora+X2+(${parseInt(idx)+1})`;
        mainImage.style.opacity = 1;
      }, 120);
    });
  });

  // ---------- COLOR SWATCHES ----------
  const swatches = document.querySelectorAll('.swatch');
  const selectedColorLabel = document.getElementById('selectedColor');
  swatches.forEach(sw => {
    sw.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('selected'));
      sw.classList.add('selected');
      selectedColorLabel.textContent = sw.dataset.color;
    });
  });

  // ---------- CART ----------
  let cartCount = 0;
  const cartCountEl = document.getElementById('cartCount');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  const qtySelect = document.getElementById('qtySelect');

  function showToast(msg){
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  document.getElementById('addToCartBtn').addEventListener('click', () => {
    const qty = parseInt(qtySelect.value, 10);
    cartCount += qty;
    cartCountEl.textContent = cartCount;
    showToast(`Added ${qty} item${qty > 1 ? 's' : ''} to Cart`);
  });

  document.getElementById('buyNowBtn').addEventListener('click', () => {
    showToast('Proceeding to secure checkout…');
  });

  document.getElementById('cartBtn').addEventListener('click', () => {
    showToast(cartCount === 0 ? 'Your cart is empty' : `You have ${cartCount} item(s) in cart`);
  });

  // ---------- WISHLIST / COMPARE ----------
  const wishlistBtn = document.getElementById('wishlistBtn');
  wishlistBtn.addEventListener('click', () => {
    const active = wishlistBtn.textContent.includes('♥');
    wishlistBtn.textContent = active ? '♡ Add to Wish List' : '♥ Added to Wish List';
    showToast(active ? 'Removed from Wish List' : 'Added to Wish List');
  });

  document.getElementById('compareBtn').addEventListener('click', () => {
    showToast('Added to comparison list');
  });

  // ---------- TABS ----------
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // Jump straight to reviews tab from the ratings link
  document.getElementById('ratingCountLink').addEventListener('click', (e) => {
    e.preventDefault();
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    document.querySelector('[data-tab="reviews"]').classList.add('active');
    document.getElementById('reviews').classList.add('active');
    document.getElementById('reviews').scrollIntoView({behavior:'smooth', block:'start'});
  });

  // ---------- REVIEW HELPFUL VOTES ----------
  document.querySelectorAll('.helpful-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const countSpan = btn.parentElement.querySelector('.voted-count');
      let current = parseInt(countSpan.textContent, 10);
      if (!btn.classList.contains('voted')) {
        current += 1;
        btn.classList.add('voted');
        btn.textContent = 'Helpful ✓';
      } else {
        current -= 1;
        btn.classList.remove('voted');
        btn.textContent = 'Helpful';
      }
      countSpan.textContent = `${current} people found this helpful`;
    });
  });

  // ---------- LIVE COUNTDOWN ----------
  let totalSeconds = 4 * 3600 + 12 * 60;
  const countdownEl = document.getElementById('countdown');
  setInterval(() => {
    if (totalSeconds <= 0) return;
    totalSeconds -= 60;
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    countdownEl.textContent = `${hrs} hrs ${mins} mins`;
  }, 60000);

  // ---------- BACK TO TOP ----------
  document.getElementById('backTop').addEventListener('click', () => {
    window.scrollTo({top:0, behavior:'smooth'});
  });
