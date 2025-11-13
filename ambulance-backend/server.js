import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// =====================
// ===== USERS ========
// =====================

app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

app.post("/users", async (req, res) => {
  const { name, email, phoneNumber } = req.body;
  try {
    const newUser = await prisma.user.create({ data: { name, email, phoneNumber } });
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to create user" });
  }
});

// =====================
// ===== DRIVERS =======
// =====================

app.get("/drivers", async (req, res) => {
  try {
    const drivers = await prisma.driver.findMany();
    res.json(drivers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch drivers" });
  }
});

app.post("/drivers", async (req, res) => {
  const { name, phoneNumber, email, status } = req.body;
  try {
    const newDriver = await prisma.driver.create({
      data: { name, phoneNumber, email: email || "", status: status || "Inactive" },
    });
    res.status(201).json(newDriver);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to create driver" });
  }
});

// =====================
// ===== RIDES =========
// =====================

// Get all rides with user and driver info
app.get("/rides", async (req, res) => {
  try {
    const rides = await prisma.rides.findMany({
      orderBy: { createdAt: "desc" }, // note: your schema has `cratedAt` (typo in schema)
      include: {
        user: true,
        driver: true,
      },
    });

    // Map rides to a clean format for frontend
    const ridesMapped = rides.map((ride) => ({
  id: ride.id,
  charge: ride.charge ?? 0,
  currentLocationName: ride.currentLocationName,
  destinationLocationName: ride.destinationLocationName,
  distance: ride.distance ?? "N/A",
  status: ride.status ?? "N/A",
  rating: ride.rating ?? 0,
  eta: ride.eta ?? "N/A",
  paymentMethod: ride.paymentMethod ?? "Cash",
  timestamp: ride.createdAt,
  user: {
    name: ride.user?.name || "N/A",
    phoneNumber: ride.user?.phone_number || "N/A",  // fix field name
    email: ride.user?.email || "N/A",
  },
  driver: {
    name: ride.driver?.name || "N/A",
    phoneNumber: ride.driver?.phone_number || "N/A",  // fix field name
    email: ride.driver?.email || "N/A",
    vehicle: ride.driver?.vehicle_type || "N/A", // optional
  },
}));


    res.json({ success: true, rides: ridesMapped });
  } catch (err) {
    console.error("Error fetching rides:", err);
    res.status(500).json({ success: false, message: "Failed to fetch rides" });
  }
});

// =====================
// ===== SERVER ========
// =====================

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); //to ride use mongooos