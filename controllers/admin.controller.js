const nodemailer = require("nodemailer");
const Complaint = require("../models/complaint.js"); // Ensure correct model import

module.exports.accept = async (req, res, next) => {
    try {
        const id = req.params.id;
        const complaint = await Complaint.findById(id).populate('user');
        
        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        complaint.status = "Resolved";
        await complaint.save();

        // Set up email transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL, // Replace with your email
                pass: process.env.PASSWORD, // Replace with your email password (use environment variables for security)
            },
        });

        // Email options
        const mailOptions = {
            from: process.env.EMAIL,
            to: complaint.user.email, // Assuming complaint object has user's email
            subject: "Complaint Resolved Notification",
            text: `Hello ${complaint.user.firstname}, your complaint (ID: ${complaint._id}) has been resolved.`,
        };

        // Send email
        await transporter.sendMail(mailOptions);

       req.flash('success',"Complaint resolved and email sent!");
       res.redirect('/admin');
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
module.exports.reject=async (req,res,next)=>{
    try {
        const id = req.params.id;
        const complaint = await Complaint.findById(id).populate('user');
        
        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        complaint.status = "Rejected";
        await complaint.save();

        // Set up email transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL, // Replace with your email
                pass: process.env.PASSWORD, // Replace with your email password (use environment variables for security)
            },
        });

        // Email options
        const mailOptions = {
            from: process.env.EMAIL,
            to: complaint.user.email, // Assuming complaint object has user's email
            subject: "Complaint Rejected Notification",
            text: `Hello ${complaint.user.firstname}, your complaint (ID: ${complaint._id}) has been Rejected.`,
        };

        // Send email
        await transporter.sendMail(mailOptions);

       req.flash('success',"Complaint Rejected and email sent!");
       res.redirect('/admin');
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
