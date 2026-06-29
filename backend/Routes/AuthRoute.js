const express= require('express')
const router= express.Router()

const AuthController= require('../Controller/AuthController')

router.post('/registerUser',AuthController.registeruser)
router.post('/signin',AuthController.signin)


module.exports= router