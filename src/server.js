const express = require('express');
const app = express();
app.use(express.json());

app.get("/", (req,res) => {
    res.send("hello world ");
});

//dynamic routes
notes = [ ];

app.post("/notes", (req,res) => {

    console.log(req.body);
    notes.push(req.body);
    res.send("see console");
    
});
app.get("/notes", (req,res) => {
     res.send(notes);
});
app.get("/notes/:id",(req,res)=>{
    id = req.params.id;
    res.send(notes[id]);
    });
module.exports = app;