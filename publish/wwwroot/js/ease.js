(() => {
  'use strict';
  const form = document.querySelector('[data-add-form]');
  if (!form) return;
  const submit = form.querySelector('button[type="submit"]');
  // "Order now": add the piece to the bag, then go straight to the order page.
  document.querySelectorAll('[data-buy-now]').forEach(b => b.addEventListener('click', () => {
    if (submit.disabled) return;
    form.dataset.buyNow = '1';
    form.requestSubmit(submit);
    delete form.dataset.buyNow;
  }));
  // Phone bar: keeps the price and "Add to bag" in reach while the customer scrolls the photos.
  const bar = document.querySelector('[data-buy-bar]');
  if (!bar || !('IntersectionObserver' in window)) return;
  bar.querySelector('[data-buy-bar-add]').addEventListener('click', () => { if (!submit.disabled) form.requestSubmit(submit); });
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting || e.boundingClientRect.top < 0; }, { threshold: 0 }).observe(form);
})();
