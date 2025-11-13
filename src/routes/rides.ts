// models/Ride.ts
import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  user: Object,          // save user info
  driver: Object,        // save driver info
  eta: String,
  price: Number,
  paymentMethod: String,
  currentLocationName: String,
  destinationLocationName: String,
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Ride", rideSchema);



