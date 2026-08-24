import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ORDERS_FILE = path.join(__dirname, 'orders.json');

/**
 * Read all orders from the JSON file
 */
export function getOrders() {
  try {
    if (!fs.existsSync(ORDERS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading orders:', err.message);
    return [];
  }
}

/**
 * Save all orders to the JSON file
 */
export function saveOrders(orders) {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving orders:', err.message);
    return false;
  }
}

/**
 * Find an order by its ID (case-insensitive)
 */
export function findOrder(orderId) {
  const orders = getOrders();
  const normalized = orderId.trim().toUpperCase();
  return orders.find((o) => o.id.toUpperCase() === normalized) || null;
}

/**
 * Find orders by customer phone number
 */
export function findOrdersByPhone(phone) {
  const orders = getOrders();
  const clean = phone.replace(/[\s\-()]/g, '');
  return orders.filter((o) => {
    const orderPhone = o.phone.replace(/[\s\-()]/g, '');
    return orderPhone.includes(clean) || clean.includes(orderPhone);
  });
}
