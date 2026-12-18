const mongoose = require('mongoose');
URI = process.env.MONGODB_URL;


async function connectdb(){
  await mongoose.connect(URI);
  console.log('connected to db');
}


module.exports = connectdb;