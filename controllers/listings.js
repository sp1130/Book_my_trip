const Listing = require("../models/listing.js");

//index route
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

/// new
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new");
};

//show route
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {   //Nested .populated
                path: "author",
            }
        });
    res.render("Listings/show.ejs", { listing });
};



//create listing
module.exports.createListing = async (req, res) => {
    //Image upload url extract and filename extra
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    // Assign logged-in user as owner
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    await newListing.save();
    req.flash("success", "New Property Added!");
    res.redirect("/listings");
};


// Edit form
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    res.render("listings/edit.ejs", { listing });
};


//update listing
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });   // 2 paremetr id and obj that is ...req...

    //condition that if new img updated only then to run this code
    if (typeof req.file !=="undefined") {
        //Image update url extract and filename extra
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        //agaian listing save with new img
        await listing.save();
    };

    //END condition

    req.flash("success", "Updated !");
    res.redirect(`/listings/${id}`);
};

//detele listing
module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
};