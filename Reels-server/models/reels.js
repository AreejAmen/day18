const mongoose = require('mongoose');

const reels = new mongoose.Schema({
    username: {
        type: String,
        ref: 'users',
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
     urlVideo: {
        type: String,
        required: true
    }
},
 {
    timestamps: true
});
const reelsData = mongoose.model('reels', reels);
module.exports = { reelsData }