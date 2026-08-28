const express = require("express");
const router = express.Router();
const User = require("../models/user");
const passport = require("passport");
const session = require("express-session");
const flash = require("connect-flash");
const { saveRedirectUrl } = require("../middleware");

//require users.js
const userController = require("../controllers/users");
const wrapAsync = require("../utils/wrapAsync");



// renderr signup  & render routes  ----using router.route   format
router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));



// routes for login     and   Login POST route
router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.Login);


// routes for logout 
router.get("/logout", userController.Logout);


module.exports = router;