const mongoose= require('mongoose')
const bcrypt= require('bcrypt')
const UserSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    address:{
        type:String,
    },
    role:{
        type:String,
        enum:['admin','student'],
        default:'student'
    }
},{
    timestamps:true
})


UserSchema.pre('save',async function(){
    try{
        if(!this.isModified("password")) return 
        const salt= await bcrypt.genSalt(10)
        const hashedpassword= await bcrypt.hash(this.password,salt)

        this.password= hashedpassword

    }
    catch(err){
        throw err;
    }
})


UserSchema.methods.comparePassword= async function(userpassword){
    return  await bcrypt.compare(userpassword,this.password)

}




module.exports= mongoose.model("user",UserSchema)