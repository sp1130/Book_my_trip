const Listing = require("../models/listing.js");
const Review  = require("../models/review.js");


//Post Route
module.exports.createReview = async (req, res) => {      // validatereview  id a middleware here 
    let listing = await Listing.findById(req.params.id)
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    // every listing will have review array  so will push 
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success", "Your Reviewed !");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
};
