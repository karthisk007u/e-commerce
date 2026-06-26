import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        productName: String,
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
        image: String,
      },
    ],
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'at_hub', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'pending',
    },
    shippingAddress: {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
    },
    paymentMethod: {
      type: String,
      enum: ['Credit/Debit Card', 'Net Banking', 'UPI', 'Cash on Delivery'],
      default: 'Cash on Delivery',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
    },
    paymentDetails: {
      provider: String,
      cardLastDigits: String,
      upiId: String,
      bankName: String,
      transactionId: String,
    },
    tracking: {
      orderPlaced: {
        date: { type: Date, default: Date.now },
        status: { type: Boolean, default: true },
      },
      confirmed: {
        date: Date,
        status: Boolean,
      },
      processingBySellerStarted: {
        date: Date,
        status: Boolean,
      },
      processingBySellerCompleted: {
        date: Date,
        status: Boolean,
      },
      shippedFromWarehouse: {
        date: Date,
        status: Boolean,
        location: String,
      },
      arrivedAtHub: {
        date: Date,
        status: Boolean,
        hubName: String,
        hubLocation: String,
      },
      outForDelivery: {
        date: Date,
        status: Boolean,
        driveName: String,
      },
      delivered: {
        date: Date,
        status: Boolean,
        deliveredAt: String,
      },
    },
    estimatedDelivery: Date,
    currentHub: {
      name: String,
      location: String,
      lastUpdated: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
