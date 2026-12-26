
const Order = require("../models/Order");
const Product = require("../models/Product");

// CREATE ORDER - CASH ON DELIVERY
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || !items.length || !shippingAddress) {
      return res.status(400).json({
        message: "Cart items and shipping address are required"
      });
    }

    const requiredFields = [
      "fullName",
      "phone",
      "address",
      "city",
      "pincode"
    ];

    for (const field of requiredFields) {
      if (!shippingAddress[field]) {
        return res.status(400).json({
          message: `${field} is required`
        });
      }
    }

    // Combine duplicate product IDs
    const quantities = new Map();

    for (const item of items) {
      if (
        !item.product ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid cart item"
        });
      }

      const id = String(item.product);
      quantities.set(id, (quantities.get(id) || 0) + item.quantity);
    }

    const orderItems = [];
    let totalAmount = 0;

    // Validate products and available stock
    for (const [productId, quantity] of quantities) {
      const product = await Product.findOne({
        _id: productId,
        isActive: true
      });

      if (!product) {
        return res.status(404).json({
          message: "One or more products were not found"
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image
      });

      totalAmount += product.price * quantity;
    }

    // Create the COD order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "PENDING"
    });

    // Reduce stock after successful order creation
    for (const item of orderItems) {
      const result = await Product.updateOne(
        {
          _id: item.product,
          stock: { $gte: item.quantity }
        },
        {
          $inc: { stock: -item.quantity }
        }
      );

      if (result.modifiedCount !== 1) {
        // Restore any earlier stock changes
        for (const previous of orderItems) {
          if (previous.product.toString() === item.product.toString()) {
            break;
          }

          await Product.updateOne(
            { _id: previous.product },
            { $inc: { stock: previous.quantity } }
          );
        }

        await Order.findByIdAndDelete(order._id);

        return res.status(409).json({
          message: "Stock changed during checkout. Please try again."
        });
      }
    }

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: "Order creation failed",
      error: error.message
    });
  }
};

// GET MY ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });
  }
};

// GET SINGLE ORDER
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch order",
      error: error.message
    });
  }
};

// ADMIN - GET ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message
    });
  }
};

// ADMIN - UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "Confirmed",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    const { orderStatus } = req.body;

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (
      order.orderStatus === "Cancelled" ||
      order.orderStatus === "Delivered"
    ) {
      return res.status(400).json({
        message: "This order can no longer be updated"
      });
    }

    order.orderStatus = orderStatus;
    await order.save();

    res.json({
      message: "Order status updated successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status",
      error: error.message
    });
  }
};


exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (order.orderStatus !== "Pending") {
      return res.status(400).json({
        message: "Only pending orders can be cancelled"
      });
    }

    for (const item of order.items) {
      await Product.updateOne(
        { _id: item.product },
        { $inc: { stock: item.quantity } }
      );
    }

    order.orderStatus = "Cancelled";
    await order.save();

    res.json({
      success: true,
      message: "Order cancelled successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to cancel order",
      error: error.message
    });
  }
};