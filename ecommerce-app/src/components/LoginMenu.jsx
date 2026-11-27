import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiUser } from 'react-icons/fi';

// Navbar dropdown for visitors: separate options for customers and sellers.
function LoginMenu() {

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="login-menu" ref={menuRef}>

      <button
        type="button"
        className="login-menu-btn"
        onClick={() => setOpen(current => !current)}
        aria-expanded={open}
      >
        <FiUser size={18} />
        Login
        <FiChevronDown size={14} />
      </button>

      {open && (
        <div className="login-menu-panel">

          <span className="login-menu-label">For customers</span>
          <Link to="/login" onClick={close}>Customer Login</Link>
          <Link to="/register" onClick={close}>Create Customer Account</Link>

          <span className="login-menu-label">For sellers</span>
          <Link to="/seller/login" onClick={close}>Seller Login</Link>
          <Link to="/seller/register" onClick={close}>Register as Seller</Link>

        </div>
      )}

    </div>
  );
}

export default LoginMenu;