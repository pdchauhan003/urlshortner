const express=require('express');
const app=express();
const mg=require('mongoose');
const {nanoid}=require('nanoid');  //for generate random stringss
const cors=require('cors');
require('dotenv').config();

app.use(express.json());
app.use(cors());

mg.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const urlSchema=new mg.Schema({
    originalUrl:String,
    shortenedUrl:String
});

const Url=mg.model('Url', urlSchema);

app.post('/shortUrl',async(req,res)=>{
    let {urlOrignal}=req.body;
    const shorturl=nanoid(5);
    if(!(urlOrignal.startsWith('http'))){
        urlOrignal='http://'+urlOrignal;  // because of like send google.com then does not any url google.com then we add http
    }
    await Url.create({
        originalUrl:urlOrignal,
        shortenedUrl:shorturl
    });
    res.json({shortUrll:`http://localhost:1313/${shorturl}`});
});


app.get('/:shorter',async(req,res)=>{
    const {shorter}=req.params;
    const url=await Url.findOne({shortenedUrl:shorter});
    if(!url){
        return res.json({message:'shorten url is not metched'});
    }
    res.redirect(url.originalUrl);
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});