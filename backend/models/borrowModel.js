const mongoose = require('mongoose')

const BorrowSchema=  new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    book:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"book",
        required:true
    },
    issuedate:{
        type:Date,
        default:Date.now
    },
    returndate:{
        type:Date
    },
    status:{
        type:String,
        enum:["issued","returned"],
        default:"issued"
    }
},{
    timestamps:true
})


const BorrowModel= mongoose.model('borrowbook',BorrowSchema)

module.exports= BorrowModel