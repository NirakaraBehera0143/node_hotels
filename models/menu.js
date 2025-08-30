const mongoose = require('mongoose');
//define menu schema
const menuSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,

    },
    price: {
        type: Number,
        required: true,
    },
    taste: {
        type: String,
        enum: ['sweet', 'spicy', 'sour'],
        required: true,
    },
    is_drink: {
        type: Boolean,
        default: false,
    },
    ingredients: {
        type: [String],
        default: [],

    },

    num_sales: {
        type: Number,
        default: 0,
    }

});
//create menu model
const menu = mongoose.model('Menu', menuSchema);
module.exports = menu;