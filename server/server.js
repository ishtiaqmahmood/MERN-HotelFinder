import express from "express";
import fs from "fs";
import morgan from "morgan";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

const app = express();

// DB connection
mongoose
  .connect(process.env.DATABASE, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Database connected"))
  .catch((err) => console.log("DB connection err: ", err));

// middleware
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// route middleware

//app.use("/api", router);
import authRoutes from "./routes/auth.js";
import hotelRoutes from "./routes/hotel.js";
import stripeRoutes from "./routes/stripe.js";

app.use("/api", authRoutes);
app.use("/api", hotelRoutes);
app.use("/api", stripeRoutes);

// port
const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
