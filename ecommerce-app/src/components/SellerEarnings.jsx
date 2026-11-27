import { FiDollarSign } from 'react-icons/fi';

import { getSellerSummary } from '../data/orders';
import { formatPrice } from '../data/products';

function SellerEarnings({ user }) {

  const summary = getSellerSummary(user.id);

  return (
    <div>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="seller-stat">
            <FiDollarSign />
            <h4>{formatPrice(summary.earned)}</h4>
            <p>Total Earnings</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="seller-stat">
            <FiDollarSign />
            <h4>{formatPrice(summary.pending)}</h4>
            <p>Pending (not delivered yet)</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="seller-stat">
            <FiDollarSign />
            <h4>{summary.deliveredItems}</h4>
            <p>Items Delivered</p>
          </div>
        </div>

      </div>

      <div className="seller-panel mt-4">
        <h4>How earnings work</h4>
        <p className="text-muted mb-0">
          Orders are paid by cash on delivery. An item counts as earned once
          you mark it as delivered. Cancelled items are never counted.
        </p>
      </div>

    </div>
  );
}

export default SellerEarnings;