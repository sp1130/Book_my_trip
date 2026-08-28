const Listing = require("./models/listing.js");
const { ListingSchema, reviewSchema } = require("./schema.js"); //
const ExpressError = require("./utils/ExpressError.js");// ExpressError Class to indentify deff errror


//loggincheck midllesware
module.exports.isLoggedIn = (req, res, next) => {

    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash(
            "error",
            "Please login your account!"
        );
        return res.redirect("/login");
    }
    next();

}
//redirecturl middlreware

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


//owner middlreware

module.exports.isOwner =async (req,res, next)=>{
     // allowing owner only to update 
     let { id } = req.params;
    let listing = await Listing.findById(id);
       // If listing doesn't exist
    if (!listing) {
        req.flash("error", "Property not found!");
        return res.redirect("/listings");
    }

    // Check whether logged-in user is the owner
    if (!listing.owner.equals(res.locals.currUser._id)) {

        req.flash("error", "Access Denied!");

        return res.redirect(`/listings/${id}`);
    }

    next();
};




// Validate listing 
module.exports.validateListing = (req, res, next) => {
    let { error } = ListingSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.message);
    }  
      next();
};



// Validate review 
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.message);
    }
    next();
};
