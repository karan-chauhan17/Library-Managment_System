const mongoose= require('mongoose')
const MONGOD_URL= process.env.MONGOD_URL

const connectDB= async ()=>{
    try{
        const db = await mongoose.connect(MONGOD_URL)
        console.log(`mongo db connected to ${db.connection.host} `)

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"mongodb db is not connected "
        })
    }
}
connectDB()

module.exports= connectDB