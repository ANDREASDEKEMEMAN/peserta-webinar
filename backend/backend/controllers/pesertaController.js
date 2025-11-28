import Peserta from "../models/PesertaModel.js";
import Webinar from "../models/WebinarModel.js";

// Add Peserta
export const addPeserta = async (req, res) => {
    try {
        const { nama, email, no_hp, webinar_id } = req.body;

        if (!webinar_id) {
            return res.json({ error: "webinar_id wajib diisi!" });
        }

        await Peserta.create({
            nama,
            email,
            no_hp,
            webinar_id
        });

        res.json({ msg: "Peserta Created" });

    } catch (error) {
        res.json({ error: error.message });
    }
};

// GET Peserta + relasi Webinar
export const getPeserta = async (req, res) => {
    try {
        const response = await Peserta.findAll({
            include: {
                model: Webinar,
                attributes: ["judul", "tanggal"]
            }
        });

        res.json(response);

    } catch (error) {
        res.json({ error: error.message });
    }
};
