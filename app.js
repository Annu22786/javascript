const app = require('./src/server');
const mongose = require('./src/DB/db');

mongose();

app.listen(3000,() =>{ 
    console.log("server started");
});