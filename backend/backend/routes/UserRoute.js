import express from "express";
import Peserta from "../models/UserModel.js";
import Webinar from "../models/WebinarModel.js";

const router = express.Router();

router.get("/peserta", async(req, res) => {
    const result = await Peserta.findAll({
        include: Webinar
    });
    res.json(result);
});

export default router;
