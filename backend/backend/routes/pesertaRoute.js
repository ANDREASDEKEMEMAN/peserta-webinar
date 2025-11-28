import express from "express";
import { getPeserta, addPeserta } from "../controllers/PesertaController.js";

const router = express.Router();

router.get("/peserta", getPeserta);
router.post("/peserta", addPeserta);

export default router;
