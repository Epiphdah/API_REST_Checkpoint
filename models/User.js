// Importation de mongoose
const mongoose = require("mongoose");


// Création du schéma User
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    }

});


// Exportation du modèle User
module.exports = mongoose.model("User", userSchema);