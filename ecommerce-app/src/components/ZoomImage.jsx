import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';

// Unsplash photos can be asked for in a bigger size for the full-screen view.
const getLargeImage = (src) =>
  src.includes('images.unsplash.com')
    ? src.replace(/([?&])w=\d+/, '$1w=1400')
    : src;

// Big product photo (like Croma):
// - the mouse over it zooms in where the mouse is
// - a click opens the photo full screen
function ZoomImage({ src, alt, onError }) {

  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const [open, setOpen] = useState(false);

  // While the full-screen photo is open: Escape closes it and the page behind stays still.
  useEffect(() => {
    if (!open) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;

    setOrigin(`${x}% ${y}%`);
  };

  const openPhoto = () => {
    setZoomed(false);
    setOpen(true);
  };

  return (
    <>

      <div
        className={`zoom-frame ${zoomed ? 'zoomed' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Open photo in full size"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMove}
        onClick={openPhoto}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPhoto();
          }
        }}
      >
        <img
          src={src}
          alt={alt}
          onError={onError}
          style={{ transformOrigin: origin }}
        />
      </div>

      {open && createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >

          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(false)}
            aria-label="Close photo"
          >
            <FiX />
          </button>

          <img
            src={getLargeImage(src)}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            onError={onError}
          />

          <span className="lightbox-hint">Click outside the photo or press Esc to close</span>

        </div>,
        document.body
      )}

    </>
  );
}

export default ZoomImage;