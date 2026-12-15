const mongoose = require('mongoose');



async function connectdb(){
  await mongoose.connect("mongodb+srv://Hi:jXTT83F26hPEQIkY@cluster0.eql6jdc.mongodb.net/database");
  console.log('connected to db')
}


module.exports = connectdb;