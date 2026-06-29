const express =require('express')
const router=    express.Router()

const BorrowController= require('../Controller/BorrowController')

const {jwtAuthmiddlware}= require('../Middlware/AuthMidllware')

router.post("/borrow/:bookid",jwtAuthmiddlware,BorrowController.borrwoBook)
router.post("/returnBook/:borrowId",jwtAuthmiddlware,BorrowController.returnBook)
router.get("/myBorrowedBooks",jwtAuthmiddlware,BorrowController.myBorrowedBooks)

module.exports= router