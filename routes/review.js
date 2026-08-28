const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router({ mergeParams: true, });
const ExpressError = require("../utils/ExpressError.js");// ExpressError Class to indentify deff errror
const Review = require("../models/review.js");
const Listing = require("../models/listing");
const { validateReview, isLoggedIn } = require("../middleware.js")


//review controller import
const reviewController = require("../controllers/reviews.js");



//Review Route POST route
router.post("/", validateReview, isLoggedIn, wrapAsync(reviewController.createReview));


//Review Route delete

router.delete("/:reviewId", isLoggedIn, wrapAsync(reviewController.deleteReview));

module.exports = router;