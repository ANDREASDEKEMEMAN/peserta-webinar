import express from "express";
import { getWebinar, addWebinar } from "../controllers/WebinarController.js";


const router = express.Router();


router.get("/webinar", getWebinar);
router.post("/webinar", addWebinar);


export default router;