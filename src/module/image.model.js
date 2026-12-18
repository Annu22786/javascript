const mongoose = require('mongoose');

const imageschema = new mongoose.Schema ({
    image: String,
    caption : String,
});

const imagemodel = mongoose.model("post",imageschema);

module.exports = imagemodel;
