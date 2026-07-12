
const mongoose = require('mongoose');

const iceCreamSchema = new mongoose.Schema({
    iceCreamName: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    flavor: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
    calories: {
        type: Number,
        required: true,
    }
    
});
module.exports= mongoose.model('IceCream',iceCreamSchema);