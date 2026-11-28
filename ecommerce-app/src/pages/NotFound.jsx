import { useState } from 'react';
import { Link } from 'react-router-dom';

// Image shown on the "page not found" screen. Change this one line to use another image.
const NOT_FOUND_IMAGE =
  'https://cdn.dribbble.com/userupload/42167003/file/original-ada8235ffb4181914973613249265967.gif';

function NotFound() {

  // If the image link stops working, show the big "404" text instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="container py-5">

      <div className="not-found">

        {imageFailed ? (
          <span className="not-found-code">404</span>
        ) : (
          <img
            className="not-found-image"
            src={NOT_FOUND_IMAGE}
            alt="Page not found"
            onError={() => setImageFailed(true)}
          />
        )}

        <h2>Page Not Found</h2>

        <p>
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn btn-dark">
            Go to Home
          </Link>

          <Link to="/shop" className="btn btn-outline-dark">
            Browse Products
          </Link>
        </div>

      </div>

    </div>
  );
}

export default NotFound;