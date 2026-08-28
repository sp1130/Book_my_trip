//ENV require
if (process.env.NODE_ENV != "production") {
    require("dotenv").config();
}
// console.log(process.env.SECRET)

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");   //methodOverride
const path = require("path");      // path 
const ejsMate = require("ejs-mate");// EJS mate    help creating templates    for Eg Navbar
const ExpressError = require("./utils/ExpressError.js");// ExpressError Class to indentify deff errror
const session = require("express-session");  // sesssions 
const MongoStore = require("connect-mongo").MongoStore;  //connect mongo 
const flash = require("connect-flash");
//Authentication  require starts 
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing");  // import routers for listings,.js
const reviewRouter = require("./routes/review");  // import routers for review,js
const userRouter = require("./routes/user.js"); // user import
const { register } = require("module");







// const MONGO_URL = "use u r mongo URL TO CONNECT"; 

const dbUrl = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(dbUrl);
}

// access index.ejs  here  so we create set 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));  //call and use  methodeOverride 
app.engine('ejs', ejsMate); // ejs mate 
app.use(express.static(path.join(__dirname, "/public")));// USE static file ....css



//connect -mongo
const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {

        secret: process.env.SECRET,

    }, 
        touchAfter:24 * 3600,  //24 hrs * 3600 sec  | we srore session info of user
});

// if any error
store.on("error", (err)=>{
    console.log("Eroor in Mongo Store",err);
    
});


// passing session 
const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 1 * 24 * 60 * 60 * 1000,  // 1 day last cokkies 
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,   // prevent it from  cross -scripting attact 
    },
};





app.use(session(sessionOptions)); // sessions
app.use(flash());


// pAssport-local strts ----------------------------------------------------------------------------

app.use(passport.initialize());  //initializer to initialized passport
app.use(passport.session()); // for users  as they browse page -to-page , to identify same user or not we use session in passport
passport.use(new LocalStrategy(User.authenticate()));

// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


//-----------------------------end------------------------------------------------------------------
// Flash messages
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.get("/", (req, res) => {
    res.redirect("/listings");
});



//using routers
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);



// error middlreware
app.all("/*splat", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// Middleware for error handling
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;
    // res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs", { message });
});



app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});