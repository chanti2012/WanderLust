const mongoose = require("mongoose");
const Listing = require("./models/listing");

(async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
    console.log("Connected to DB");
    await Listing.updateMany({}, { $set: { category: "Trending" } });
    console.log("All listings updated with default category");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    console.log("Connection closed");
  }
})();
