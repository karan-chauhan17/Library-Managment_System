const UserModel= require('../models/userModel')


exports.profile= async (req,res)=>{
    try{
        const user= await UserModel.findById(req.user.id)
        if(!user){
            return res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            message:"user proflie",
            profile:{
                name:user.name,
                email:user.email,
                address:user.address
            }
        })

    }
    catch(err){
         res.status(500).json({
        message:"internal server error in profile api"
    })

    }
}


exports.updateuser= async (req,res)=>{
    try{
        const {name,address}= req.body
        const user= await UserModel.findByIdAndUpdate(req.user.id,{name,address},{
            new:true,
            runValidators:true
        })

        if(!user){
            res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            message:"user updated succefully",
            user
        })

    }
    catch(err){
        console.log(err)
         res.status(500).json({
        message:"internal server error in profile api"
    })
    }
}

exports.updatePassword= async (req,res)=>{
    try{
       
        const user= await UserModel.findById(req.user.id)
        if(!user){
            res.status(404).json({
                message:'user not found'
            })
        }

        const {currentpassword,newpassword}= req.body
        if(!currentpassword || !newpassword){
            return res.status(400).json({
                message:"all fileds are required"
            })
        }

        const checkpassword= await user.comparePassword(currentpassword)
        console.log(checkpassword)
        if(!checkpassword){
            return res.status(404).json({
                message:"current password is wrong"
            })
        }

       user.password= newpassword

       await user.save()

       res.status(200).json({
        message:"password updated succfully "
       })

    }
    catch(err){
        console.log(err)
          res.status(500).json({
        message:"internal server error in updatedpassword api"
    })
        
    }
}


exports.deleteuser= async (req,res)=>{
    try{
        const user= await UserModel.findByIdAndDelete(req.user.id)
        console.log(user)
        if(!user){
            return res.status(404).json({
                message:"can't delete because user not found"
            })
        }

        res.status(200).json({
            message:"user delete succesfully",
          
        })

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"internal server error"
        })
    }
}

