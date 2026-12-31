const mongoose = require('mongoose');
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose");
const userSchema=new Schema({ 
    email:{
        type:String,
        required:true,
    },
    firstname:{
        type:String,
        
    },
    lastname:{
        type:String,
        
    },
    address:{
        type:String,
        default:""
    },
    role: {
        type: String,
        enum: ['User', 'Admin'],
        default: 'User'
    }

});
userSchema.plugin(passportLocalMongoose);
const User=mongoose.model("User",userSchema);
module.exports=User;