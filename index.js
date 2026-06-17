const express = require('express')
const app = express()
const Animal = require("./models/Animal")
const AnimalRoutes = require('./routes/animalroute')
const authRoutes = require('./routes/authrouter')
console.log(authRoutes);
const connectDB = require('./config/db')
connectDB()

app.use(express.json())
app.use("/api",AnimalRoutes)
app.use("/api/auth",authRoutes)
app.use("/uploads",express.static("uploads"))

app.get('/',(req,res)=>{
    res.send('server is working')
})


app.listen(3002,()=>{
    console.log("server started")
})