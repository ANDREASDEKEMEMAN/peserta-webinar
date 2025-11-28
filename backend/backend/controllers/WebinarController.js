import Webinar from "../models/WebinarModel.js";


export const getWebinar = async (req, res) => {
const response = await Webinar.findAll();
res.json(response);
};


export const addWebinar = async (req, res) => {
try {
await Webinar.create(req.body);
res.json({ msg: "Webinar Created" });
} catch (error) {
res.json({ error: error.message });
}
};