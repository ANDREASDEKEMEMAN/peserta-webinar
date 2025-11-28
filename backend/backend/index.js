import express from "express";
import cors from "cors";
import db from "./config/Database.js";


import PesertaRoute from "./routes/PesertaRoute.js";
import WebinarRoute from "./routes/WebinarRoute.js";


const app = express();
app.use(cors());
app.use(express.json());


app.use(PesertaRoute);
app.use(WebinarRoute);


(async () => {
await db.sync();
console.log("Database Connected...");
})();


app.listen(5000, () => console.log("Server running on port 5000"));