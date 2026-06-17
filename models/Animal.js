const mongoose = require("mongoose")

const Animalschema = new mongoose.Schema({

    name:{
        type:String
    },
    category:{
        type:String
    },
    description:{
        type:String
    },
    image:{
        type:String
    }

    
})

module.exports = mongoose.model("Animal",Animalschema)