const mongoose = require('mongoose');
const Schema=mongoose.Schema;
const User=require("./user.js")
const Department=require("./department.js");
const complaintSchema=new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        
    },
    department: {
        type: String,
        
    },
    type: {
        type: String,
        enum: ['Grievance', 'Suggestion'],
        
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Pending', 'Resolved', 'In Progress','Rejected'],
        default: 'Pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },

//     user_id:{
//         type:Schema.Types.ObjectId,
//         ref:"User"
//     },
//     dept_id:{
//         type:Schema.Types.ObjectId,
//         ref:"Department"

//     },
//     Type:{
//         type:String,
//     },
//     Title:{
//         type:String
//     },

// Content:{
//     type:String,
// },
// Status:{
//     type:String
// },
// Updates:{
//     type:Schema.Types.ObjectId,
//     ref:"",
// }

})
// owner:{
//     type:Schema.Types.ObjectId,
//     ref:"User"
// }
module.exports = mongoose.model('Complaint', complaintSchema);

