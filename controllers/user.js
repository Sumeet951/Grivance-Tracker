const User=require("../models/user");
const passport=require("passport");
const LocalStrategy=require("passport-local");

module.exports.renderSignupForm=(req,res)=>{
    res.render("./signup.ejs");
}

module.exports.signup=async (req,res)=>{
    try{
     let {username,password,email}=req.body;
     const newUser=new User({username,email});
     const registeredUser=await User.register(newUser,password);
     console.log(registeredUser);
    // res.status(200).json({
    //     success:true,
    //     message:'User Created Succesfully',
    //     user:registeredUser
    // })
    res.redirect("/login");
    }
    catch(e){
    res.status(500).json({
        success:false,
    
       message:e.message
    })
 }
}
 module.exports.renderLoginform=(req,res)=>{
    res.render("./login.ejs", { message: null });
 }
 module.exports.login=async (req,res)=>{
    try {
       const user=req.user
        if(user.role==='Admin'){
            res.redirect("/admin");
        }
        res.redirect("/home")
        
      }
      catch (err) {
        console.log("Error during login:", err);
        req.flash('error',`${err.message}`)
        res.redirect('/login')
    }
}
// module.exports.logout=async(req,res,next)=>{
//     req.logout((err)=>{
//         if(err){
//             return next(err)
//         }
//        res.status(200).json({
//             success:true,
//             message:'You are logged out!',
//             res.redirect("/login.ejs")
//        })
//     })
// }
module.exports.logout = async (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    // ✅ Set a flash message
    req.flash("success", "You are logged out!");

    // ✅ Redirect to login page
    res.redirect("/login");
  });
};

module.exports.getUserDetail=async (req,res,next)=>{
    try{
        const user=req.user;
        return res.status(200).json({
            success:true,
            message:"User data fetch Succesfully",
            user
        })
    }
    catch(e){
        return res.status(500).json({
            success:false,
            message:e.message
        })
    }
}
module.exports.adminlogin=async (req,res,next)=>{
    try{
 res.redirect('/admin');
    }
    catch(e){

    }
}
 
