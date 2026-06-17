const mongoose = require("mongoose")

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb+srv://mukteshnaidu07_db_user:muktesh53@cluster0.jpxoyt7.mongodb.net/?appName=Cluster0")
        console.log("db connected")
    }catch(err){
        console.log(err)
    }
}

module.exports = connectDB;