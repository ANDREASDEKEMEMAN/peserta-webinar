import { Sequelize } from "sequelize";
import db from "../config/Database.js";

const { DataTypes } = Sequelize;

const Webinar = db.define('webinars', {
    judul: DataTypes.STRING,
    tanggal: DataTypes.DATE,
}, {
    freezeTableName: true
});

export default Webinar;
