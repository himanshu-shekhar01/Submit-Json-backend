const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(bodyParser.urlencoded({extended:false}));
app.use(cors());

app.use(express.static(path.join(__dirname,'public')));

app.get("/", (req, res) => {
  // res.send("Welcome! Server is running."); //toh server pe dikhayega
  // console.log("running");
  res.sendFile(__dirname + "/public/index.html");
});
console.log(__dirname + "/public/index.html");

const PORT = 8000;
mongoose.connect("mongodb://localhost:27017/formDB",{
  // useNewUrlParser: true,
  // useUnifiedTopology: true,
}).then(()=>(
  console.log("Connected to MongoDB")
));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  language: String,
});
 
const User = mongoose.model("User", userSchema); //humne ek model bnaa diya yani define kr diya 
//ab ye data show karega agar aapke paas koi data hai toh
//jab data server pe dikhana tha toh humne get ki help li ab server pe data send karna hai toh post karenge

app.post("/submit", async (req, res) => {  //ye ek function hai request kaa yaha pe destructuring ho rhi hai 
  try {
    const { name, email, language } = req.body;  //jo bhi data hai yaha likh do ab usi data ko store karna hai new keyword ki help se
    const newUser = new User({ 
      name, 
      email, 
      language 
    });
    await newUser.save();
    res.status(201).json({ message: "Data saved successfully!" });
  } catch (err) {
    res.status(500).json({ mesxsage: "Error saving data", error: err.message });
  }a
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
