const express=require('express')
const router= express.Router()
const BookController= require('../Controller/BookController')
const {jwtAuthmiddlware}= require('../Middlware/AuthMidllware')
const authorized= require('../Middlware/roleMiddlware')
const bookModel = require('../models/bookModel')



router.post('/enterbook',jwtAuthmiddlware,authorized("admin"),BookController.createBook)
router.get('/getbook',BookController.getbook)
router.get('/getsinglebook/:id',BookController.getsingleBook)
router.put('/updatebook/:id',jwtAuthmiddlware,authorized('admin'),BookController.updatebook)
router.delete('/deletebook/:id',jwtAuthmiddlware,authorized('admin'),BookController.deletebook)
module.exports= router
