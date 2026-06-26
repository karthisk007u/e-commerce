import '../styles/order-tracking.css';

function OrderTracking({ tracking, status, currentHub, estimatedDelivery }) {
  const trackingStages = [
    {
      key: 'orderPlaced',
      label: 'Order Placed',
      icon: '📦',
      description: 'Your order has been placed',
    },
    {
      key: 'confirmed',
      label: 'Order Confirmed',
      icon: '✓',
      description: 'Seller has confirmed your order',
    },
    {
      key: 'processingBySellerStarted',
      label: 'Processing Started',
      icon: '⚙️',
      description: 'Seller is processing your order',
    },
    {
      key: 'processingBySellerCompleted',
      label: 'Processing Complete',
      icon: '✓',
      description: 'Seller has prepared your items',
    },
    {
      key: 'shippedFromWarehouse',
      label: 'Shipped',
      icon: '🚚',
      description: 'Items dispatched from warehouse',
    },
    {
      key: 'arrivedAtHub',
      label: 'At Hub',
      icon: '🏢',
      description: 'Arrived at distribution hub',
    },
    {
      key: 'outForDelivery',
      label: 'Out for Delivery',
      icon: '🛵',
      description: 'Driver is delivering your order',
    },
    {
      key: 'delivered',
      label: 'Delivered',
      icon: '🎉',
      description: 'Order delivered successfully',
    },
  ];

  const getStageStatus = (key) => {
    if (!tracking[key]) return 'pending';
    return tracking[key].status ? 'completed' : 'pending';
  };

  const getCurrentStageIndex = () => {
    for (let i = trackingStages.length - 1; i >= 0; i--) {
      if (getStageStatus(trackingStages[i].key) === 'completed') {
        return i;
      }
    }
    return -1;
  };

  const currentStageIndex = getCurrentStageIndex();

  const getStatusColor = (index) => {
    if (index < currentStageIndex) return 'completed';
    if (index === currentStageIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="order-tracking">
      <div className="tracking-timeline">
        {trackingStages.map((stage, index) => {
          const stageStatus = getStatusColor(index);
          const stageData = tracking[stage.key];
          const isCompleted = stageStatus === 'completed' || stageStatus === 'current';

          return (
            <div key={stage.key} className={`timeline-item ${stageStatus}`}>
              <div className="timeline-marker">
                <div className="marker-dot">
                  {isCompleted ? '✓' : stage.icon}
                </div>
                {index < trackingStages.length - 1 && <div className="marker-line" />}
              </div>

              <div className="timeline-content">
                <h3 className="stage-label">{stage.label}</h3>
                <p className="stage-description">{stage.description}</p>

                {stageData && stageData.date && (
                  <div className="stage-date">
                    {new Date(stageData.date).toLocaleDateString()} at{' '}
                    {new Date(stageData.date).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                )}

                {stage.key === 'shippedFromWarehouse' && stageData?.location && (
                  <div className="stage-detail">
                    📍 From: {stageData.location}
                  </div>
                )}

                {stage.key === 'arrivedAtHub' && stageData && (
                  <div className="stage-detail">
                    <div>📍 Hub: {stageData.hubName}</div>
                    <div>📌 Location: {stageData.hubLocation}</div>
                  </div>
                )}

                {stage.key === 'outForDelivery' && stageData?.driveName && (
                  <div className="stage-detail">
                    👤 Driver: {stageData.driveName}
                  </div>
                )}

                {stage.key === 'delivered' && stageData?.deliveredAt && (
                  <div className="stage-detail">
                    📍 Delivered at: {stageData.deliveredAt}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="tracking-info-box">
        {currentHub && currentHub.name && (
          <div className="info-item">
            <span className="info-label">Current Location:</span>
            <span className="info-value">
              {currentHub.name} - {currentHub.location}
            </span>
          </div>
        )}

        {estimatedDelivery && status !== 'delivered' && (
          <div className="info-item">
            <span className="info-label">Estimated Delivery:</span>
            <span className="info-value">
              {new Date(estimatedDelivery).toLocaleDateString()}
            </span>
          </div>
        )}

        {status === 'delivered' && (
          <div className="info-item success">
            <span className="info-label">✓ Order Delivered</span>
          </div>
        )}

        {status === 'cancelled' && (
          <div className="info-item cancelled">
            <span className="info-label">✗ Order Cancelled</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderTracking;
