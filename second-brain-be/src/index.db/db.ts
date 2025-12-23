
import {  Schema , model } from "mongoose"
import mongoose  from "mongoose";


const Users =new  Schema(
    {
        username: {type :String , unique:true, required:true}, 
        password :{type: String , required:true}

    }
);

const Content = new Schema({

 link:{type: String },
 title:{type:String, unique:true},
 type :{type: String},
 tags  : [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
 userId: {type: mongoose.Types.ObjectId, ref: 'User',required:true}

});

const Tag = new Schema({

    title : {type: String , unique : true }
})



const Link = new Schema({
     hash: { type: String, required: true },
  userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
});


const User_model = model("User",Users);
const Content_model = model("Content",Content);
const Tag_model = model("Tag",Tag);
const Link_model = model("Link",Link);

export{User_model,Content_model, Tag_model,Link_model}

// const contentSchema = new Schema({
//   title: String,
//   link: String,
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true,
//     validate: async function(value) {
//       const user = await User.findById(value);
//       if (!user) {
//         throw new Error('User does not exist');
//       }
//     }
//   }
// });
