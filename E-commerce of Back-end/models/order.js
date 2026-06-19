const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  productName:String,

  quantity:Number,

  userId:String

});

module.exports = mongoose.model("Order",orderSchema);