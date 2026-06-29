const mongoose = require('mongoose')
const paginate= require('mongoose-paginate-v2')

const BookSchema= mongoose.Schema({
    tittle:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    quantity:{
        type:Number,
        required:true,
        min:0

    },
    availabelCopies:{
        type:Number,
        required:true,
        min:0
    },
    image:{
         type:String
    }

},{
    
    timestamps:true
})


mongoose.plugin(paginate)

module.exports= mongoose.model("book",BookSchema)