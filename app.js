require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const session = require("express-session");
const User = require("./models/user.js");
const userRouter = require("./routes/user.js");
// const methodOverride = require('method-override');
const landRouter=require("./routes/landpage.js");
const departmentRoutes = require('./routes/departmentroutes.js');
const adminRoutes=require('./routes/admin.routes.js')
const methodOverride = require('method-override');
const cors=require('cors');


const app = express();

// Database Connection
async function main() {
  try {
    await mongoose.connect(
            process.env.MONGO_URL || "mongodb://127.0.0.1:27017/grievance"
        );
    console.log("✅ Database Connected Successfully");
  } catch (err) {
    console.error("❌ Database Connection Error:", err);
    process.exit(1);
  }
}
main();

// Middleware
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "/public")));
app.use(cors({
    origin:'http://localhost:5173', // frontend url accesing
    credentials:true
}));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "defaultSecret",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Global Middleware for Flash Messages & User
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});


// Demo User Route
app.get("/demouser", async (req, res) => {
  try {
    let fakeUser = new User({ username: "sumeetGupta" });
    let newUser = await User.register(fakeUser, "helloworld");
    res.send(newUser);
  } catch (err) {
    res.status(500).send("Error creating user: " + err.message);
  }
});

// Routes
app.use("/", userRouter);
app.use("/",landRouter);
app.use('/departments', departmentRoutes);
app.use('/admin',adminRoutes);

app.get("/", (req, res) => res.send("Working..."));
const PORT = process.env.PORT || 3000;




app.listen(PORT,"0.0.0.0", () => console.log(`🚀 Server running at http://localhost:${PORT}`));
