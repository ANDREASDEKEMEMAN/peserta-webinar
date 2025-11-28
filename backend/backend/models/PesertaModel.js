import { Sequelize } from "sequelize";
import db from "../config/Database.js";
import Webinar from "./WebinarModel.js";

const { DataTypes } = Sequelize;

const Peserta = db.define('peserta', {
    nama: DataTypes.STRING,
    email: DataTypes.STRING,
    no_hp: DataTypes.STRING,
    webinar_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    freezeTableName: true
});

// RELASI
Webinar.hasMany(Peserta, { foreignKey: 'webinar_id' });
Peserta.belongsTo(Webinar, { foreignKey: 'webinar_id' });

export default Peserta;
