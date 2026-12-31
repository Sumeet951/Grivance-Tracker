const express=require("express");
const User=require("../models/user");
const complaint = require("../models/complaint");
const { accept, reject } = require("../controllers/admin.controller");
const router=express.Router()
router.get('/',async (req,res)=>{
    const usersData=await complaint.find({}).populate('user','firstname username');
    console.log(usersData);
    res.render('./adminHomepage.ejs',{usersData})
});
router.post('/:id',accept)
router.post('/reject/:id',reject);
module.exports= router;