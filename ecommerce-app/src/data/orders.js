// Order logic for the whole store: checkout, customer orders, seller orders and earnings.
// Everything is saved in localStorage (demo mode, no backend yet).

import { PRODUCTS_KEY, getAllProducts } from './products';
import { validateCoupon } from './coupons';

export const ORDERS_KEY = 'shopease-orders';
export const FREE_SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 49;

export const ORDER_STATUS = {
  PLACED: 'Placed',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled'
};

// A seller can only move an item forward one step at a time.
const NEXT_STATUS = {
  [ORDER_STATUS.PLACED]: ORDER_STATUS.SHIPPED,
  [ORDER_STATUS.SHIPPED]: ORDER_STATUS.DELIVERED
};

const readList = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const writeList = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const sameId = (a, b) => String(a) === String(b);

const newestFirst = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

const fail = (message) => ({ success: false, message });

export const calculateShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

export const getOrders = () => readList(ORDERS_KEY);

export const getOrderById = (id) =>
  getOrders().find(order => order.id === id);

export const getCustomerOrders = (customerId) =>
  getOrders()
    .filter(order => sameId(order.customerId, customerId))
    .sort(newestFirst);

// Seller view: only the items that belong to this seller.
export const getSellerOrders = (sellerId) =>
  getOrders()
    .filter(order => order.items.some(item => sameId(item.sellerId, sellerId)))
    .map(order => ({
      ...order,
      items: order.items.filter(item => sameId(item.sellerId, sellerId))
    }))
    .sort(newestFirst);

// One summary status for an order that may contain items from several sellers.
export const getOrderStatus = (order) => {
  const active = order.items.filter(
    item => item.status !== ORDER_STATUS.CANCELLED
  );

  if (active.length === 0) return ORDER_STATUS.CANCELLED;

  if (active.every(item => item.status === ORDER_STATUS.DELIVERED)) {
    return ORDER_STATUS.DELIVERED;
  }

  if (active.every(item => item.status === ORDER_STATUS.PLACED)) {
    return ORDER_STATUS.PLACED;
  }

  return 'In Progress';
};

// Unique even when two orders are created in the same millisecond.
const createOrderId = () => {
  const existing = new Set(getOrders().map(order => order.id));
  let id;

  do {
    id = `SE${Date.now()}${Math.floor(Math.random() * 90 + 10)}`;
  } while (existing.has(id));

  return id;
};

export const createOrder = ({ user, cartItems, address, paymentMethod, couponCode }) => {

  if (!user || user.role !== 'customer') {
    return fail('Please login with a customer account to place an order.');
  }

  if (!cartItems || cartItems.length === 0) {
    return fail('Your cart is empty.');
  }

  const catalog = getAllProducts();
  const items = [];

  // Always trust the catalog, not the cart copy, for price and stock.
  for (const cartItem of cartItems) {

    const product = catalog.find(item => sameId(item.id, cartItem.id));

    if (!product) {
      return fail(`"${cartItem.name}" is no longer available. Please remove it from your cart.`);
    }

    if (product.stock !== undefined && product.stock < cartItem.quantity) {
      return fail(
        product.stock <= 0
          ? `"${product.name}" is out of stock.`
          : `Only ${product.stock} of "${product.name}" left in stock.`
      );
    }

    items.push({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: cartItem.quantity,
      sellerId: product.sellerId ?? null,
      seller: product.seller,
      status: ORDER_STATUS.PLACED
    });
  }

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  // The coupon is checked before anything is saved, so a bad coupon never touches the stock.
  let discount = 0;
  let freeShipping = false;
  let coupon = null;

  if (couponCode) {
    const check = validateCoupon({
      code: couponCode,
      subtotal,
      userId: user.id
    });

    if (!check.success) return fail(check.message);

    discount = check.discount;
    freeShipping = check.freeShipping;
    coupon = { code: check.coupon.code, discount };
  }

  // Reduce stock of seller products (demo products have no stock).
  const savedProducts = readList(PRODUCTS_KEY).map(product => {
    const bought = items.find(item => sameId(item.id, product.id));
    return bought
      ? { ...product, stock: Number(product.stock) - bought.quantity }
      : product;
  });

  writeList(PRODUCTS_KEY, savedProducts);

  const shipping = freeShipping ? 0 : calculateShipping(subtotal);

  const order = {
    id: createOrderId(),
    customerId: user.id,
    customerName: user.name,
    customerEmail: user.email,
    address,
    paymentMethod,
    items,
    subtotal,
    discount,
    coupon,
    shipping,
    total: subtotal - discount + shipping,
    createdAt: new Date().toISOString()
  };

  writeList(ORDERS_KEY, [...getOrders(), order]);

  return { success: true, order };
};

// Customer can cancel an item only while it is still "Placed".
export const cancelOrderItem = (orderId, itemId, customerId) => {

  const orders = getOrders();
  const order = orders.find(item => item.id === orderId);

  if (!order || !sameId(order.customerId, customerId)) {
    return fail('Order not found.');
  }

  const item = order.items.find(entry => sameId(entry.id, itemId));

  if (!item) return fail('Item not found.');

  if (item.status !== ORDER_STATUS.PLACED) {
    return fail('This item has already been shipped and cannot be cancelled.');
  }

  item.status = ORDER_STATUS.CANCELLED;

  // Put the quantity back in stock.
  const savedProducts = readList(PRODUCTS_KEY).map(product =>
    sameId(product.id, item.id)
      ? { ...product, stock: Number(product.stock) + item.quantity }
      : product
  );

  writeList(PRODUCTS_KEY, savedProducts);
  writeList(ORDERS_KEY, orders);

  return { success: true };
};

// Seller moves an item Placed -> Shipped -> Delivered.
export const advanceSellerItem = (orderId, itemId, sellerId) => {

  const orders = getOrders();
  const order = orders.find(item => item.id === orderId);

  if (!order) return fail('Order not found.');

  const item = order.items.find(
    entry => sameId(entry.id, itemId) && sameId(entry.sellerId, sellerId)
  );

  if (!item) return fail('Item not found.');

  const next = NEXT_STATUS[item.status];

  if (!next) return fail('This item cannot be updated any further.');

  item.status = next;

  writeList(ORDERS_KEY, orders);

  return { success: true };
};

// Cash on delivery: money counts as earned once the item is delivered.
export const getSellerSummary = (sellerId) => {

  const orders = getSellerOrders(sellerId);

  let earned = 0;
  let pending = 0;
  let deliveredItems = 0;

  orders.forEach(order => {
    order.items.forEach(item => {
      const amount = item.price * item.quantity;

      if (item.status === ORDER_STATUS.DELIVERED) {
        earned += amount;
        deliveredItems += item.quantity;
      } else if (item.status !== ORDER_STATUS.CANCELLED) {
        pending += amount;
      }
    });
  });

  return { orderCount: orders.length, earned, pending, deliveredItems };
};