// Coupon codes (demo mode, localStorage).
// The admin can create, disable and delete coupons from Admin Panel > Coupons.
// Each coupon can be used once per customer.

export const COUPONS_KEY = 'shopease-coupons';

// Read directly (not imported) because orders.js imports this file.
const ORDERS_KEY = 'shopease-orders';

export const COUPON_TYPES = {
  percent: 'Percent off',
  flat: 'Flat amount off',
  freeship: 'Free shipping'
};

// Created automatically the first time coupons are needed.
// "visible" decides if the coupon is listed on the checkout page.
// A hidden coupon still works when its code is typed in.
export const DEFAULT_COUPONS = [
  { code: 'WELCOME10', type: 'percent', value: 10, minOrder: 500, maxDiscount: 300, active: true, visible: false },
  { code: 'SAVE200', type: 'flat', value: 200, minOrder: 1999, maxDiscount: 0, active: true, visible: false },
  { code: 'FREESHIP', type: 'freeship', value: 0, minOrder: 0, maxDiscount: 0, active: true, visible: false }
];

const readList = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const fail = (message) => ({ success: false, message });

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`;

export const getCoupons = () => {
  // Only seed on the very first run. An admin who deletes every coupon keeps an empty list.
  if (localStorage.getItem(COUPONS_KEY) === null) {
    localStorage.setItem(COUPONS_KEY, JSON.stringify(DEFAULT_COUPONS));
    return [...DEFAULT_COUPONS];
  }

  return readList(COUPONS_KEY);
};

const saveCoupons = (coupons) => {
  localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons));
};

export const describeCoupon = (coupon) => {
  let offer = 'Free shipping';

  if (coupon.type === 'percent') {
    offer = `${coupon.value}% off`;
    if (coupon.maxDiscount > 0) offer += ` up to ${money(coupon.maxDiscount)}`;
  }

  if (coupon.type === 'flat') {
    offer = `${money(coupon.value)} off`;
  }

  return coupon.minOrder > 0
    ? `${offer} on orders above ${money(coupon.minOrder)}`
    : offer;
};

// A coupon counts as used unless every item of that order was cancelled.
const countUses = (code, customerId) =>
  readList(ORDERS_KEY).filter(order =>
    order.coupon &&
    order.coupon.code === code &&
    (customerId === undefined || String(order.customerId) === String(customerId)) &&
    order.items.some(item => item.status !== 'Cancelled')
  ).length;

export const getCouponUses = (code) => countUses(code);

export const validateCoupon = ({ code, subtotal, userId }) => {

  const normalized = String(code || '').trim().toUpperCase();

  if (!normalized) return fail('Enter a coupon code.');

  const coupon = getCoupons().find(item => item.code === normalized);

  if (!coupon || !coupon.active) return fail('This coupon code is not valid.');

  if (subtotal < coupon.minOrder) {
    return fail(`This coupon needs an order of at least ${money(coupon.minOrder)}.`);
  }

  if (userId !== undefined && countUses(coupon.code, userId) > 0) {
    return fail('You have already used this coupon.');
  }

  let discount = 0;

  if (coupon.type === 'percent') {
    discount = Math.floor((subtotal * coupon.value) / 100);

    if (coupon.maxDiscount > 0) {
      discount = Math.min(discount, coupon.maxDiscount);
    }
  }

  if (coupon.type === 'flat') {
    discount = Math.min(coupon.value, subtotal);
  }

  return {
    success: true,
    coupon,
    discount,
    freeShipping: coupon.type === 'freeship',
    message: `Coupon ${coupon.code} applied.`
  };
};

// ----- Admin helpers -----

export const addCoupon = (input) => {

  const code = String(input.code || '').trim().toUpperCase();
  const value = Number(input.value);
  const minOrder = Number(input.minOrder || 0);
  const maxDiscount = Number(input.maxDiscount || 0);

  if (!/^[A-Z0-9]{3,15}$/.test(code)) {
    return fail('Code must be 3 to 15 letters or numbers (no spaces).');
  }

  if (!COUPON_TYPES[input.type]) return fail('Choose a coupon type.');

  if (input.type === 'percent' && !(Number.isInteger(value) && value >= 1 && value <= 90)) {
    return fail('Percent must be a whole number from 1 to 90.');
  }

  if (input.type === 'flat' && !(Number.isInteger(value) && value >= 1)) {
    return fail('Flat amount must be a whole number of at least 1.');
  }

  if (!Number.isFinite(minOrder) || minOrder < 0) {
    return fail('Minimum order cannot be negative.');
  }

  if (!Number.isFinite(maxDiscount) || maxDiscount < 0) {
    return fail('Maximum discount cannot be negative.');
  }

  const coupons = getCoupons();

  if (coupons.some(item => item.code === code)) {
    return fail('A coupon with this code already exists.');
  }

  saveCoupons([
    ...coupons,
    {
      code,
      type: input.type,
      value: input.type === 'freeship' ? 0 : value,
      minOrder,
      maxDiscount: input.type === 'percent' ? maxDiscount : 0,
      active: true,
      visible: Boolean(input.visible)
    }
  ]);

  return { success: true };
};

export const setCouponActive = (code, active) => {
  const coupons = getCoupons();

  if (!coupons.some(item => item.code === code)) return fail('Coupon not found.');

  saveCoupons(coupons.map(item => (item.code === code ? { ...item, active } : item)));

  return { success: true };
};

// Show or hide a coupon on the checkout page (it still works when typed).
export const setCouponVisible = (code, visible) => {
  const coupons = getCoupons();

  if (!coupons.some(item => item.code === code)) return fail('Coupon not found.');

  saveCoupons(coupons.map(item => (item.code === code ? { ...item, visible } : item)));

  return { success: true };
};

// Coupons that the admin chose to list on the checkout page.
export const getVisibleCoupons = () =>
  getCoupons().filter(coupon => coupon.active && coupon.visible === true);

export const deleteCoupon = (code) => {
  const coupons = getCoupons();

  if (!coupons.some(item => item.code === code)) return fail('Coupon not found.');

  saveCoupons(coupons.filter(item => item.code !== code));

  return { success: true };
};