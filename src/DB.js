const {MongoClient} = require("mongodb");
require('dotenv').config();
const client = new MongoClient(process.env.uri);
module.exports=mongo;