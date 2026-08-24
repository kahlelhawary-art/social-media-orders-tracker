export function exportOrdersCSV(orders, t) {
  const headers = [
    t.orderId,
    t.customerName,
    t.phoneNumber,
    t.productName,
    t.price,
    t.date,
    t.source,
    t.status,
    t.notes,
  ];

  const escape = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = orders.map((o) => [
    o.id,
    o.customerName,
    o.phone,
    o.product,
    o.price,
    o.date,
    o.source || '',
    o.status,
    o.notes || '',
  ]);

  const csv = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ].join('\n');

  // BOM for Excel UTF-8 support
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `orders_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
