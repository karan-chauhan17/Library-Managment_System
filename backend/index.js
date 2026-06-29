const express= require('express')
const app= express()
const cors= require('cors')

// middlware
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())


// config
require('dotenv').config()
// database connetion
const db= require('./config/db')

// AuthRoute
const authRoute= require('./Routes/AuthRoute')
app.use('/api',authRoute)

// UserRoute
const UserRoute= require('./Routes/userRoute')
app.use('/api',UserRoute)

// BookRoute

const BookRoute= require('./Routes/BookRoute')
app.use('/api',BookRoute)

// borrowRoute

const BorrowRoute= require('./Routes/BorrowRoute')
app.use('/api',BorrowRoute)

PORT= process.env.PORT
app.listen(PORT,()=>{
    console.log(`server stareted on ${PORT}`)
})