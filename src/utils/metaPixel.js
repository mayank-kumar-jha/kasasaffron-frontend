const CURRENCY = 'EUR';

function callFbq(...args) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(...args);
  }
}

export function trackPageView() {
  callFbq('track', 'PageView');
}

export function trackAddToCart(item) {
  if (!item) return;
  const quantity = Number(item.quantity) || 1;
  const price = Number(item.price) || 0;
  const value = Number((price * quantity).toFixed(2));
  callFbq('track', 'AddToCart', {
    content_ids: item.id != null ? [String(item.id)] : [],
    content_type: 'product',
    currency: CURRENCY,
    value,
    num_items: quantity,
  });
}

export function trackInitiateCheckout(items, total) {
  const list = Array.isArray(items) ? items : [];
  const numItems = list.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const contentIds = list
    .filter((item) => item && item.id != null)
    .map((item) => String(item.id));
  callFbq('track', 'InitiateCheckout', {
    content_ids: contentIds,
    content_type: 'product',
    currency: CURRENCY,
    value: Number((Number(total) || 0).toFixed(2)),
    num_items: numItems,
  });
}

export function trackPurchase({ orderId, items, total } = {}) {
  const list = Array.isArray(items) ? items : [];
  const numItems = list.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const contentIds = list
    .filter((item) => item && item.id != null)
    .map((item) => String(item.id));
  const payload = {
    content_ids: contentIds,
    content_type: 'product',
    currency: CURRENCY,
    value: Number((Number(total) || 0).toFixed(2)),
    num_items: numItems,
  };
  if (orderId) {
    callFbq('track', 'Purchase', payload, { eventID: String(orderId) });
  } else {
    callFbq('track', 'Purchase', payload);
  }
}
