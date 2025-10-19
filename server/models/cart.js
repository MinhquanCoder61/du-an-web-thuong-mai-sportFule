const mongoose = require('mongoose');
const cartSchema = mongoose.Schema({
    productTitle: {
        type: String,
        require: true
    },

    image:
    {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    subTotal: {
        type: Number,
        required: true
    },
    productId: {
        type: String,
        require: true
    },
    userID: {
        type: String,
        require: true
    }
})
exports.Cart = mongoose.model('Cart', cartSchema);