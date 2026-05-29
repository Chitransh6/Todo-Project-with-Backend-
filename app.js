const express = require("express");
const app = express();
const path = require("path");
const userModel = require("./models/user");


app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,"/public")));


app.set("view engine","ejs");



app.get("/",(req,res)=>{
    res.render("index");
})


app.get("/read",async (req,res)=>{
    const allUser = await userModel.find();
    res.render("read",{users :allUser});
})

app.get('/delete/:name',async (req,res)=>{
    const deleted = await userModel.findOneAndDelete({name : req.params.name});
    res.redirect('/read');
})

app.get('/edit/:name',async(req,res)=>{
    const User = await userModel.findOne({name : req.params.name})
   res.render('edit',{User : User});
})

app.post("/create",async (req,res)=>{
    let{name,email,imgurl} = req.body;

 let createdUser =  await userModel.create({
        name,
        email,
        imgurl

    });

    res.redirect('/read');
})

app.post("/Edit",async (req,res)=>{
    let{name,Newname,Newemail,Newimgurl} = req.body;

 const updated = await userModel.findOneAndUpdate({name : name},
    { $set : {
        name : Newname,
        email : Newemail,
        imgurl : Newimgurl
        }
    },

    {new : true}
 );

 res.redirect("/read");

})

app.listen(1000);