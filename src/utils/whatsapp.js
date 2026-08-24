export function openWhatsApp(order, t) {
  const phone = order.phone.replace(/[\s\-()]/g, '');
  const cleanPhone = phone.startsWith('+') ? phone.slice(1) : phone;

  const message = [
    `✨ ${t.appName}`,
    ``,
    `📦 ${t.orderId}: ${order.id}`,
    `👤 ${t.customerName}: ${order.customerName}`,
    `🛍️ ${t.productName}: ${order.product}`,
    `💰 ${t.price}: ${t.formatPrice(order.price)}`,
    `📋 ${t.status}: ${t[order.status]}`,
    order.notes ? `📝 ${t.notes}: ${order.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
}
