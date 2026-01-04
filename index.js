const express=require("express");
const path=require("path");//humne ek path require kiya f0r the use 0f ejs templaes view f0lder and view engined
const {connectToMongoDB}=require("./connection")
const urlRoute=require("./routes/url");
 const app=express();
 const URL=require("./models/url");
 const staticRouter=require("./routes/staticRouter");
 const userRoute=require("./routes/user");

 app.use(express.json());
 app.use(express.urlencoded({extended:false}));
 const PORT=8001;
     connectToMongoDB('mongodb://127.0.0.1:27017/short-url').then(()=>console.log("m0ng0db c0nnected"));

  
     app.set("view engine","ejs");
     app.set("views",path.resolve("./views"));
    


//ejs is n0thing but embedder javascrit templates nice 0ne t00ll f0r server side rendering 0kay br0h nice things t0 d0 thiis 0ne


    app.get('/url/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );

  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(entry.redirectUrl);
});


app.use("/url",urlRoute);
app.use("/",staticRouter);
app.use("/user",userRoute);
     

 app.listen(PORT,()=>console.log("server at start 80001"));
 

