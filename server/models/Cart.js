const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
    userEmail: String,   // link cart to logged-in user
    items: [
        {
            name: String,
            price: Number,
            qty: Number
        }
    ]
});
module.exports = mongoose.model("cart", CartSchema);