import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'ShopEase';

const TITLES = {
  '/': `${SITE} | Shop Smart. Live Better.`,
  '/shop': `Shop | ${SITE}`,
  '/cart': `Cart | ${SITE}`,
  '/checkout': `Checkout | ${SITE}`,
  '/wishlist': `Wishlist | ${SITE}`,
  '/login': `Login | ${SITE}`,
  '/register': `Create Account | ${SITE}`,
  '/forgot-password': `Forgot Password | ${SITE}`,
  '/account': `My Account | ${SITE}`,
  '/seller/login': `Seller Login | ${SITE}`,
  '/seller/register': `Become a Seller | ${SITE}`,
  '/seller/dashboard': `Seller Dashboard | ${SITE}`,
  '/seller/add-product': `Add Product | ${SITE}`,
  '/admin/login': `Admin Login | ${SITE}`,
  '/admin': `Admin Panel | ${SITE}`
};

// Sets the browser tab title for each page.
function PageTitle() {

  const { pathname } = useLocation();

  useEffect(() => {
    // Product and store pages set their own title.
    if (pathname.startsWith('/product/') || pathname.startsWith('/store/')) return;

    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

    let title = TITLES[path];

    if (!title && path.startsWith('/seller/edit-product/')) {
      title = `Edit Product | ${SITE}`;
    }

    if (!title && path.startsWith('/order-success/')) {
      title = `Order Placed | ${SITE}`;
    }

    document.title = title || `Page Not Found | ${SITE}`;
  }, [pathname]);

  return null;
}

export default PageTitle;