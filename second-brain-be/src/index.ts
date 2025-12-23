import "dotenv/config";
import express from "express";
import { User_model, Content_model, Link_model } from "./index.db/db.js";
import bcrypt from "bcrypt";
import zod from "zod";
import jwt from "jsonwebtoken";
import cors from "cors";
import mongoose from "mongoose";
import { auth } from "./Middleware/user.js";
import { generateRandomLink } from "./random-link.js";

const JWT_PASSWORD = process.env.JWT_SECRET ?? "development-secret";
const MONGO_URI = process.env.MONGO_URI;

const app = express();

app.use(cors());
app.use(express.json());

async function connect() {
  if (!MONGO_URI) {
    console.error("MONGO_URI is not set. Please add it to your environment.");
    return;
  }

  await mongoose.connect(MONGO_URI);
}
connect();

app.post("/signup",async (req,res)=>{

  const username = req.body.username;
  const password = req.body.password;

    const zod_schema = zod.object({
        password:zod.string().min(3).max(20)
    })

    const passed = zod_schema.safeParse(req.body)
    if (!passed.success)return  res.status(400).json(`Password is too easy ${passed.error}`);
    
        
    

    try {

      const existing =await User_model.findOne({username});
     if (existing) return  res.status(400).json({error: "user already exist"})

        

    const hashed_Pass =await bcrypt.hash (password,5)
     User_model.create({
     username:username, 
     password: hashed_Pass
     }
     

   );

      res.status(200).json ("Signined up successfully ");
      return 

    } catch (err){
        res.status(400).json("Error while sighing up"+err)
        return
    }
 
  

    
});

app.post ("/signin", async (req, res)=>
{
    const {username , password } = req.body; 

 
    try {

        const user = await User_model.findOne({

            username
        })
        const hashed_Pass =await  bcrypt.compare(password,user!.password)

        if (hashed_Pass){
            const token = jwt.sign ({id: user?._id},JWT_PASSWORD);
            res.status(200).json({token:token})
        }
        else {
            return res.status(300).json("Invalid credentials")
        }

    }catch (err) { res.status (400).json({error: `Error while singing in ${err}`})}

    
})

app.post("/content",auth,async (req,res)=>{

         //@ts-ignore
    const userId = req.id ;
    const {link,title,type,tags}= req.body;

    try {

        const exist =await Content_model.findOne({title});

    if (exist) return res.status(400).json({error : "Content with this title already exist"})

    const user = await Content_model.create({


         link,
         title,
         type,
         tags,
         userId
    })

    if(user) res.status(200).json({msg : "Content created successfully with this object id" ,object_id:user._id })

    }catch (err) { return res.status(400).json(`Error while creating your content -- ${err}`)}
    



});

app.get("/get-content",auth,async (req , res)=>{

    try {
        //@ts-ignore
  const user_id = req.id;

    const exist = await Content_model.find({userId:user_id}).populate("userId","username"); // second argument here is selecting what data u want to populate if not whole document/db

    if (exist){
        return res.status(200).json({msg:`Foudn data with this title `, content:exist});
    }
    else{
        return res.status(400).json(`Dont found an content with this title `)
    }
    }
    catch (err) {return res.json(err)}
  
});

app.post("/delete-content",auth,async (req,res)=>{

    try {

          //@ts-ignore
    const id= req.id;
    const title = req.body.title;
    const deleted =await Content_model.findOneAndDelete({
 
        title,
        userId:id

        });

        if (deleted){

            res.status(200).json({ msg :"Content deleted successfully , Deleted content ========>", deleted_data:deleted});
        }
    } catch (err) {res.status(400).json("Error while deleting data"+err)}
  


});

app.post("/genrate-link",auth, async(req, res)=>{
          //@ts-ignore
    const user_id = req.id;

    const dowant = req.body.dowant;

    try {

         if (dowant===true){

            const alreay_exist = await Link_model.findOne({
                userId:user_id
            });
            if(alreay_exist) {return res.json({Link:alreay_exist.hash})}
            
    const random =await generateRandomLink();

    const append_link =await Link_model.create({
        hash:random, 
        userId:user_id
    });

    if (append_link){return res.status(200).json({Link : append_link.hash})}
    }
     else if (dowant===false) {
        
        const delete_link = await Link_model.deleteOne({userId:user_id})
        if(!delete_link) {return res.status(400).json("No link is stored in db with this user id")}
        else {return res.status(200).json("Dleleted link of user - "+user_id)}
        

     }


        return res.json("Send false if u want to delete the curent users link to be deleted from db or sedn true to create a new link for this user ")

    } catch (err) {return res.status(400).json(err)}
   
}

)


app.post("/see-my-content",async (req,res)=>{

    const {link} = req.body;
     if(!link) {return res.status(400).json("Link is invalid")}
    try {

        const found = await Link_model.findOne({
        hash:link
    })
    const userId= found?.userId;

    const data = await Content_model.findOne({
        userId
    }).populate("userId","username");

    if(data) {return res.status(200).json({Data: data})}
    else {return res.json("No data found on thi suser id")}
    }
    catch (err) {return res.status(400).json("Something went wrong "+err)}


})



app.listen(3000)

