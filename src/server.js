const express = require('express');
const app = express();
const notemodel = require("./module/dbschema.model")
app.use(express.json())
app.get('/',(req,res) => {
res.send("hello world");
});

app.post("/notes",async (req,res)=>{
  const note = req.body;
  await notemodel.create({
    title:note.title,
    description: note.description,
  });
  res.status(201).json({ message : "notes created sucesfull . You can view now"})
});
module.exports = app;
