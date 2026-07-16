// Importation des modules
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({path:"./config/.env"});


// Importation du modèle User
const User = require("./models/User");


// Création de l'application Express
const app = express();


// Middleware pour lire le JSON
app.use(express.json());


// Connexion à MongoDB
mongoose
.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
})
.catch((err)=>{
    console.log(err);
});


// ==========================
// GET : récupérer tous les utilisateurs
// ==========================

app.get("/users", async (req,res)=>{

    try {

        const users = await User.find();

        res.status(200).json(users);

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});



// ==========================
// POST : ajouter un utilisateur
// ==========================

app.post("/users", async(req,res)=>{

    try {

        const newUser = new User({

            name:req.body.name,
            email:req.body.email,
            age:req.body.age

        });


        const savedUser = await newUser.save();


        res.status(201).json(savedUser);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});



// ==========================
// PUT : modifier un utilisateur par ID
// ==========================

app.put("/users/:id", async(req,res)=>{

    try {

        const updatedUser = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {new:true}

        );


        res.status(200).json(updatedUser);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});



// ==========================
// DELETE : supprimer un utilisateur par ID
// ==========================

app.delete("/users/:id", async(req,res)=>{


    try {


        const deletedUser = await User.findByIdAndDelete(
            req.params.id
        );


        res.status(200).json({

            message:"User deleted",
            user:deletedUser

        });


    }catch(error){


        res.status(500).json({
            message:error.message
        });


    }


});



// Lancement du serveur

const PORT = process.env.PORT || 3000;


app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`);

});