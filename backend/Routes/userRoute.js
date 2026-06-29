const express= require('express')
const router= express.Router()
const UserController= require('../Controller/UserController')
const {jwtAuthmiddlware}= require('../Middlware/AuthMidllware')
router.get('/profile',jwtAuthmiddlware,UserController.profile)
router.put('/updateuser',jwtAuthmiddlware,UserController.updateuser)
router.patch('/updatepassword',jwtAuthmiddlware,UserController.updatePassword)
router.delete('/deleteuser',jwtAuthmiddlware,UserController.deleteuser)


module.exports= router