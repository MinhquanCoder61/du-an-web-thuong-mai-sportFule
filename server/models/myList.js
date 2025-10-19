const mongoose = require('mongoose');
const myListSchema = mongoose.Schema({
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
    productId: {
        type: String,
        require: true
    },
    userId: {
        type: String,
        require: true
    }
})
exports.MyList = mongoose.model('MyList', myListSchema);