const express=require("express");
const { landingpage, renderregisterpage, registerpage, profile, department, allComplaintFetch, oneComplaintFetch, updateprofile, renderupdateprofile, deletecomplaints, updateComplaint, renderview } = require("../controllers/landing.js");
const { isLoggedIn, authorizedRoles } = require("../middleware/auth.middleware");
const Complaint=require("../models/complaint.js")
const nodemailer = require('nodemailer');
const { renderdepartmentInformation } = require("../controllers/department.js");
const router=express.Router();
router.get("/home",landingpage);
// router.get("/register-complaint",isLoggedIn,renderregisterpage);

router.get("/profile",isLoggedIn,profile);
router.get("/register-complaint",isLoggedIn,renderregisterpage);    
router.post("/update/profile",updateprofile)
router.get("/department",isLoggedIn,department);
router.post("/register-complaint",isLoggedIn,registerpage)
router.get('/api/complaints',allComplaintFetch);
router.get('/updating/:id',async(req,res)=>
    {
        const id=req.params.id
        res.render('updatecomplaint.ejs',{id});
})
router.get('/api/complaints/:id',oneComplaintFetch);
router.delete('/api/complaints/:id',authorizedRoles('Admin'),deletecomplaints);
router.put('/api/complaints/:id',updateComplaint);

router.get("/update/profile",renderupdateprofile);
// const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: "sg297979@gmail.com",
//         pass: "sjlhvyeirctyvjkc" // Use Gmail App Password
//       }
//     });
// Assuming this is where your model is
router.get('/department-search',renderdepartmentInformation)
router.get('/view-status',renderview);

  
module.exports=router;
