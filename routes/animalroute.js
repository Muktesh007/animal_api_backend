const express = require('express')
const router = express.Router()
const upload = require("../multer")



const {
    addAnimal,
    getAllAnimals,
    getAnimalById,
    updateAnimal,
    deleteAnimal
} = require('../controller/animalcontroller')



router.post('/add/animals', upload.single("image"), addAnimal)
router.get('/get/animals',getAllAnimals)
router.get('/get/animals/:id',getAnimalById)
router.put('/update/animals/:id',updateAnimal)
router.delete('/delete/animals/:id',deleteAnimal)


module.exports = router