import { Sequelize } from "sequelize";
import db from "../config/Database.js";
import Webinar from "./WebinarModel.js";

const { DataTypes } = Sequelize;

const Peserta = db.define('peserta', {
    name: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    },
    no_hp: {
        type: DataTypes.STRING
    },
    webinar_id: {
        type: DataTypes.INTEGER
    }
}, {
    freezeTableName: true
});

// RELASI
Peserta.belongsTo(Webinar, { foreignKey: 'webinar_id' });

export default Peserta;
