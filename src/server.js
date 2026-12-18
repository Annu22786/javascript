const express = require('express');
const app = express();
const notemodel = require("./module/dbschema.model");
const uploadfile = require("./services/image.services");
require("dotenv").config();

const multer = require('multer');
const upload = multer({storage : multer.memoryStorage()});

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
app.get("/notes",async (req,res)=>{

  const notes = await notemodel.find()
  res.status(200).json({
    note : notes,
  });
});
app.delete("/notes/:id",async (req,res)=>{
 const _id = req.params.id;
 await notemodel.findOneAndDelete(_id);
  res.status(200).json({
    id : _id,
    notes:"deleted succesfull",
  });
});
app.patch("/notes/:id",async (req,res)=>{
  const id = req.params.id;
  const update = req.body.description;
  await notemodel.findOneAndUpdate({_id:id},{description:update});
  res.status(201).json({
    message:"updated succesfull",
  });
});

app.post('/create-post',upload.single('image'),async (req,res)=>{
  console.log(req.body);
  console.log(req.file);
  const result = await uploadfile(req.file.buffer);
  console.log(result)
  res.status(201).send("response taken");
});

module.exports = app;
