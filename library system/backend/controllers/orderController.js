import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const { userId, items, totalPrice, shippingAddress, paymentMethod, paymentDetails } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }

    const paymentStatus = paymentMethod === 'Cash on Delivery' ? 'pending' : 'paid';

    const newOrder = new Order({
      userId,
      items,
      totalPrice,
      shippingAddress,
      paymentMethod: paymentMethod || 'Cash on Delivery',
      paymentStatus,
      paymentDetails: paymentDetails || {},
      tracking: {
        orderPlaced: {
          date: new Date(),
          status: true,
        },
      },
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    });

    await newOrder.save();
    return res.status(201).json(newOrder);
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ message: 'Server error while creating order.' });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId }).populate('items.productId').sort({ createdAt: -1 });

    return res.status(200).json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ message: 'Server error while fetching orders.' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId).populate('items.productId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    return res.status(200).json(order);
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ message: 'Server error while fetching order.' });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, trackingData } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    order.status = status;

    if (trackingData) {
      if (trackingData.confirmed) {
        order.tracking.confirmed = { date: new Date(), status: true };
      }
      if (trackingData.processingBySellerStarted) {
        order.tracking.processingBySellerStarted = { date: new Date(), status: true };
      }
      if (trackingData.processingBySellerCompleted) {
        order.tracking.processingBySellerCompleted = { date: new Date(), status: true };
      }
      if (trackingData.shippedFromWarehouse) {
        order.tracking.shippedFromWarehouse = {
          date: new Date(),
          status: true,
          location: trackingData.warehouseLocation || 'Warehouse',
        };
      }
      if (trackingData.arrivedAtHub) {
        order.tracking.arrivedAtHub = {
          date: new Date(),
          status: true,
          hubName: trackingData.hubName || 'Distribution Hub',
          hubLocation: trackingData.hubLocation || 'Processing Center',
        };
        order.currentHub = {
          name: trackingData.hubName || 'Distribution Hub',
          location: trackingData.hubLocation || 'Processing Center',
          lastUpdated: new Date(),
        };
      }
      if (trackingData.outForDelivery) {
        order.tracking.outForDelivery = {
          date: new Date(),
          status: true,
          driveName: trackingData.driveName || 'Driver',
        };
      }
      if (trackingData.delivered) {
        order.tracking.delivered = {
          date: new Date(),
          status: true,
          deliveredAt: trackingData.deliveredAt || order.shippingAddress.city,
        };
      }
    }

    await order.save();
    return res.status(200).json(order);
  } catch (error) {
    console.error('Update order error:', error);
    return res.status(500).json({ message: 'Server error while updating order.' });
  }
};

export const getOrderTracking = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const trackingInfo = {
      orderId: order._id,
      status: order.status,
      tracking: order.tracking,
      currentHub: order.currentHub,
      estimatedDelivery: order.estimatedDelivery,
      shippingAddress: order.shippingAddress,      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,    };

    return res.status(200).json(trackingInfo);
  } catch (error) {
    console.error('Get tracking error:', error);
    return res.status(500).json({ message: 'Server error while fetching tracking info.' });
  }
};
