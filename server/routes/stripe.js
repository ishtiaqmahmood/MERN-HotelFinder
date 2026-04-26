import express from "express";
import { createConnectAccount } from "../controllers/stripe.js";
import { requireSignin } from "../middlewares/index.js";

const router = express.Router();

router.post("/create-connect-account", requireSignin, createConnectAccount);

export default router;
