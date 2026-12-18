const app = require('./src/server');
const connectdb = require('./src/DB/db');
require("dotenv").config();

connectdb();

app.listen(3000,() =>{ 
    console.log("server started");
});