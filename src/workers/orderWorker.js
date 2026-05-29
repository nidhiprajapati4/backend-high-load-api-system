const mongoose = require("mongoose");
const orderQueue = require("../queues/orderQueue");

const Order = require("../models/Order");

mongoose.connect("mongodb://127.0.0.1:27017/highload");

console.log("Worker Started");

const processQueue = async () => {
  if (orderQueue.length > 0) {
    const job = orderQueue.shift();

    try {
      console.log("Processing Job:", job.id);

      await new Promise((resolve) =>
        setTimeout(resolve, 5000)
      );

      await Order.create({
        userId: job.userId,
        productId: job.productId,
        status: "completed",
      });

      console.log("Job Completed:", job.id);
    } catch (error) {
      console.log("Job Failed");

      if (job.attempts < 3) {
        job.attempts++;

        orderQueue.push(job);

        console.log(
          `Retrying Job ${job.id} Attempt ${job.attempts}`
        );
      }
    }
  }
};

setInterval(processQueue, 2000);