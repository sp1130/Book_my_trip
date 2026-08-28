const User = require("../models/user.js");

//rendersignup

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs")
};



//signup
module.exports.signup = async (req, res) => {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.flash("success", " Welcome to Book My Stay!");
    res.redirect("/login");
};


//renderlogin
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}

//login 
module.exports.Login = async (req, res) => {
    req.flash("success", "Welcome to Book My Trip!");

    // Get the page user originally wanted to visit
    let redirectUrl = req.session.redirectUrl || "/listings";

    // Remove it after using it
    delete req.session.redirectUrl;

    res.redirect(redirectUrl);
};


module.exports.Logout =  (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Your are Logged-Out!")
        res.redirect("/listings");
    });
};