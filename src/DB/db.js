const {MongoClient} = require('mongodb');
require(dotenv).config()


const client = new MongoClient(url);
URl = process.env.MONGODB_URL;

const dbname = 'project'

async function mongoseconnect(){
   await client.connect();
   return console.log('successfully connnected');
};



module.exports = mongoseconnect();