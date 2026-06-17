const Animal = require("../models/Animal")

const addAnimal = async (req,res)=>{
    try{
        const animal = await Animal.create({
            name: req.body.name,
            category: req.body.category,
            description: req.body.description,
            image: req.file.path,
        });
        res.status(201).json({
            message: "Animal Added",animal
        });
    }
    catch(err){
        res.status(500).json({
            message: err
        });

    }
}

const getAllAnimals = async (req,res)=>{
    try{
        const animals = await Animal.find()
        res.status(200).json({
            message: "Animals fetched",animals   })
    } catch(err){
        res.status(500).json({
            message:err
        })
    }
}

const getAnimalById = async (req,res)=>{
    try{
        const animal = await Animal.findById(req.params.id)
        res.status(200).json({
            message: "Animal fetched",animal
        })
    } catch(err){
        res.status(500).json({
            message:err
        })
    }
}

const updateAnimal = async (req,res)=>{
    try{
        const animal = await Animal.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true
        })
        res.status(200).json({
            message: "Animal updated",animal
        })
        
    } catch(err){
        res.status(500).json({
            message:err
        })
    }
}

const deleteAnimal = async (req,res)=>{
    try{
        await Animal.findByIdAndDelete(req.params.id)
        res.status(200).json({
            message: "Animal deleted"
        })
    } catch(err){
        res.status(500).json({
            message:err
        })
    }
}

module.exports = {
    addAnimal,
    getAllAnimals,
    getAnimalById,
    updateAnimal,
    deleteAnimal
}