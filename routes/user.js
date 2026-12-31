const express=require("express");
const router=express.Router();
const User=require("../models/user");
const passport=require("passport");
const session =require('express-session');
const UserController=require("../controllers/user.js");
const { isLoggedIn, authorizedRoles } = require("../middleware/auth.middleware.js");
router.get("/",(req,res)=>{
    res.send("Working");
});
router.get("/signup",(UserController.renderSignupForm));
router.post("/signup",UserController.signup);
router.get("/me",UserController.getUserDetail);
router.get("/login",UserController.renderLoginform);
// router.post("/login", (req, res, next) => {
//     passport.authenticate("local", (err, user, info) => {
//       if (err) {
//         return res.status(400).json({ success: false, message: err.message });;
//       }
//       if (!user) {
//         return res.status(500).json({ success: false, message: info.message });;;
//       }
  
//       req.logIn(user, (err) => {
//         if (err) {
//           return res.json({ success: false, message: err.message });
//         }
//         else{
//           console.log("done");
//           return res.json({ success: true, message: "Login Successful", user });
//         }
  
//         // ✅ Role-based redirection
//         // if (user.role === "Admin") {
//         //   return res.redirect("/admin");
//         // } else {
//         //   return res.redirect("/home");
//         // }
//       });
//     })(req, res, next);
//   });
router.post("/login", passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
}), UserController.login);
  
  
router.get("/logout",UserController.logout)
module.exports=router;
