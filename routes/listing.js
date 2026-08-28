const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");// wrapAsync fun
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

//imported listings.js
const listingController = require("../controllers/listings.js");


//npm multer to add images 
const multer = require("multer");

//require cloudinary and strog from Config 
const { storage } = require("../cloudConfig.js");

//npm multer to add images 
const upload = multer({ storage });





//usring router.routes format for create and index
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        validateListing,
        upload.single("listing[image]"),
        wrapAsync(listingController.createListing));




// New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);




// using router.route    for  update | show | delete
router
    .route("/:id")
    .put(validateListing,
        isLoggedIn,
        isOwner,
        upload.single("listing[image]"),
        listingController.updateListing)   //update
    .get(wrapAsync(listingController.showListing))                           // show
    .delete(isLoggedIn, isOwner, listingController.deleteListing); //delete




// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, listingController.renderEditForm);



module.exports = router;
