const orderQueue = require("../queues/orderQueue");

exports.createOrder = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const job = {
      id: Date.now(),
      userId,
      productId,
      attempts: 0,
      status: "pending",
    };

    orderQueue.push(job);

    res.json({
      success: true,
      message: "Order added to queue",
      job,
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
    });
  }
};