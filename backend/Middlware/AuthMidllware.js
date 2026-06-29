const jwt = require('jsonwebtoken')

const jwtAuthmiddlware= (req,res,next)=>{
    try{
        const authorization = req.headers.authorization
        if(!authorization){
            return res.status(401).json({
                message:"aunauthrized"
            })
        }

        const token=  authorization.split((" "))[1]
        if(!token){
            return res.status(401).json({
                message:"token not found "
            })
        }

        const decode = jwt.verify(token,process.env.SECRET_KEY)
        req.user= decode 
        next()
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"internal server error"
        })
    }

}


const generatToken=  (userdata)=>{
    return jwt.sign(userdata,process.env.SECRET_KEY,{
        expiresIn:"1d"
    })
}


module.exports= {jwtAuthmiddlware,generatToken}