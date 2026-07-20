const RAZORPAY_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${RAZORPAY_SCRIPT}"]`);
    if (existingScript) {
      existingScript.addEventListener('load', resolve, { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Razorpay could not be loaded.')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Razorpay could not be loaded.'));
    document.head.appendChild(script);
  });
}

export async function startRazorpayCheckout(booking, customer, onSuccess) {
  await loadRazorpay();
  const orderResponse = await fetch('/api/payments/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ booking, customer }),
  });

  if (!orderResponse.ok) throw new Error('Unable to create a payment order.');
  const order = await orderResponse.json();
  if (!order.key || !order.id || !order.amount || !order.currency) {
    throw new Error('The payment service returned an incomplete order.');
  }

  const checkout = new window.Razorpay({
    key: order.key,
    amount: order.amount,
    currency: order.currency,
    name: 'FlexCare Physiotherapy',
    description: booking.serviceType,
    order_id: order.id,
    prefill: { name: booking.name, contact: booking.phone, email: customer?.email || '' },
    theme: { color: '#0d9488' },
    handler: async (payment) => {
      const verifyResponse = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payment, orderId: order.id, booking, customer }),
      });
      if (!verifyResponse.ok) throw new Error('Payment verification failed.');
      onSuccess(payment);
    },
  });
  checkout.open();
}
