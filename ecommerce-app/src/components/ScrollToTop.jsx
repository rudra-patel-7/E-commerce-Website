import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Every time the page (path) changes, start again from the top.
function ScrollToTop() {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;