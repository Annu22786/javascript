const mongoose = require('mongoose');
//define structure of our data how it will look 
const noteschema = new mongoose.Schema(
  {
    title: String ,
    descripton : String,
  }
);

const notemodel = mongoose.model("note",noteschema);

module.exports = notemodel;