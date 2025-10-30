const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({storage});


router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );

//New Route
router.get("/new", isLoggedIn,listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.detroyListing)
  );

//Edit Route
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));


// 🔍 Search Listings
router.get("/search", async (req, res) => {
  const { q } = req.query;
  try {
    const allListings = await Listing.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } }
      ]
    });
    res.render("listings/index", { allListings });
  } catch (e) {
    console.log(e);
    res.redirect("/listings");
  }
});

// 🏷️ Category Filter
router.get("/category/:cat", async (req, res) => {
  const { cat } = req.params;
  try {
    const allListings = await Listing.find({ category: cat });
    res.render("listings/index", { allListings });
  } catch (e) {
    console.log(e);
    res.redirect("/listings");
  }
});



module.exports = router;