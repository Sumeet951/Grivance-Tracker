const Complaint=require("../models/complaint.js");
const Department = require("../models/department.js");
const User=require("../models/user.js");
const nodemailer = require('nodemailer');
module.exports.landingpage=async (req,res)=>{
    res.render("./dashboard.ejs");
};
module.exports.renderregisterpage=async(req,res)=>{
    res.render("./registercomplaint.ejs");
};
// module.exports.registerpage = async (req, res) => {
//   try {
//     const { title, department, type, description } = req.body;


//     if (!title || !department || !type) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     const complaint = new Complaint({
//       title,
//       department,
//       type,
//       description,
//       user: req.user._id
//     });

//     await complaint.save();
//     console.log("Complaint submitted:", complaint);

//     // Optional: req.flash('success', 'Complaint submitted successfully.');
//     res.status(201).json({
//       success: true,
//       message: 'Complaint submitted successfully',
//       complaint: complaint
//     })
//   } catch (err) {
//     console.error("Error creating complaint:", err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };
module.exports.registerpage = async (req, res, next) => {
  try {
    const { title, department, type, description } = req.body;

    if (!title || !department || !type) {
      req.flash("error", "All fields are required.");
      return res.redirect("/complaints/new"); // redirect back to form page
    }

    const complaint = new Complaint({
      title,
      department,
      type,
      description,
      user: req.user._id
    });

    await complaint.save();
    console.log("Complaint submitted:", complaint);

    // ✅ Flash success message
    req.flash("success", "Complaint submitted successfully!");
    res.redirect("/home"); // redirect to complaints list or dashboard
  } catch (err) {
    console.error("Error creating complaint:", err);
    req.flash("error", "Internal Server Error");
    res.redirect("/register-complaint"); // redirect back to form page
  }
};

  
module.exports.profile=async(req,res,next)=>{
  const complaints = await Complaint.find({ user: req.user._id });
    res.render("./profilepage.ejs",{complaints});
};
module.exports.department=async(req,res,next)=>{
    const complaints = await Department.find({ user: req.user_id });
    res.render("./department.ejs",{complaints});
};
module.exports.allComplaintFetch=async (req, res) => {
    try {
      const complaints = await Complaint.find({ user: req.user._id });
      res.json(complaints);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch complaints' });
    }
  };
  module.exports.oneComplaintFetch=async (req,res)=>{
    try{
        const complaints=await Complaint.findById(req.params.id);
        if (!complaints) return res.status(404).json({ error: 'Complaint not found' });
        res.json(complaints);
    }
    catch(err){
        res.status(500).json({
            success:true,
            message:'failed to fetch complaints'
        })
    }
  }
  module.exports.renderupdateprofile=(req,res)=>{
    res.render("./updateprofile");
  }
  module.exports.updateprofile = async (req, res, next) => {
  try {
    const { email, firstname, lastname, address } = req.body;
    const userId = req.user._id; // Passport.js provides logged-in user

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { email, firstname, lastname, address },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      req.flash("error", "User not found!");
      return res.redirect("/profile"); // redirect back to profile page
    }

    // ✅ Flash success message
    req.flash("success", "Profile updated successfully!");
    res.redirect("/profile"); // redirect to profile page (or wherever you want)
  } catch (err) {
    console.error("Error updating user:", err);
    req.flash("error", "Internal Server Error");
    res.redirect("/profile");
  }
};

  module.exports.deletecomplaints=async(req,res)=>{
    try{
      const complaintId=req.params.id;
    const complaint=Complaint.findByIdAndDelete(complaintId);
    if(!complaint){
      return res.status(400).json({
        success:false,
        message:"Complaint Not available"
      })
    }
    req.flash('success','Complaint deleted Succesfully');
    res.status(200).json({
      success:true,
      message:"Complaint deleted Successfully",
      complaint
    });
    }
    catch(e){
      res.status(500).json({
        success:false,
        message:"Internal Server Error"
      })

    }
  };

  const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD // Use Gmail App Password
      }
    });
    module.exports.updateComplaint=async (req, res) => {
      try {
        const complaintId = req.params.id;
        const { status } = req.body;
        console.log(status);
    
        // Find the complaint by ID and update the status
        const updatedComplaint = await Complaint.findByIdAndUpdate(
          complaintId, 
          { status }, // Pass the status as part of an object
          { new: true, runValidators: true } // Ensure the updated data and validation
        )
    
        // If no complaint is found, return an error
        if (!updatedComplaint) {
          return res.status(404).json({
            success: false,
            message: 'Complaint not found'
          });
        }
    
        // If the status is 'Resolved', send an email notification
        if (status === 'Resolved' || status === 'In Progress') {
          const complaint = await Complaint.findById(complaintId).populate('user'); // Fetch the full complaint details
    
          const mailOptions = {
            from: process.env.EMAIL,
            to: complaint.user.email, // Make sure user has an email field
            subject: 'Your Complaint Has Been Resolved',
            html: `
              <h2>Hello ${complaint.user.firstname},</h2>
              <p>Your complaint titled "<strong>${complaint.title}</strong>" has been marked as <strong>${status}</strong>.</p>
              <p>Thank you for your patience.</p>
            `
          };
    
          // Send the email using your nodemailer transporter
          transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
              console.error('Error sending email:', error);
            } else {
              console.log('Email sent:', info.response);
            }
          });
        }
    
        // Send a successful response with the updated complaint
        return res.status(200).json({
          success: true,
          message: 'Complaint updated successfully',
          complaint: updatedComplaint
        });
    
      } catch (error) {
        // Handle any errors that may occur
        console.error('Error updating complaint:', error);
        return res.status(500).json({
          success: false,
          message: 'Something went wrong while updating the complaint'
        });
      }
    }
    module.exports.renderview = async (req, res, next) => {
      try {
        const complaints = await Complaint.find({ user: req.user._id }).populate('user');
        res.render('viewComplaint', { complaints });
      } catch (err) {
        console.error("Error fetching complaints:", err);
        req.flash('error', 'Could not load your complaints.');
        res.redirect('/home');
      }
    };
    
    
  