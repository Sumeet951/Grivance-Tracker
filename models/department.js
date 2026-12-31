const mongoose = require('mongoose');
const Schema=mongoose.Schema;
const departmentSchema=new Schema({
    departmentname:{
        type:String,
    },
    contact:{
        type:String
    },
    address:{
        type:String
    },
    link:{
        type:String
    },
    email:{
        type:String
    }
})
module.exports=mongoose.model("Department",departmentSchema);
