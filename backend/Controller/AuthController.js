const UserModel= require('../models/userModel')
const {generatToken}= require('../Middlware/AuthMidllware')

exports.registeruser= async(req,res)=>{
    try{
        const {name,email,password,}= req.body

        if(!name || !email || !password){
            return res.status(400).json({
                message:"all field are required"        
            })
        }

        const oldUser= await UserModel.findOne({email})
        if(oldUser){
            return res.status(400).json({
                message:"email already exist"
            })
        }

        const newuser= await UserModel.create({name,email,password})

        res.status(201).json({
            message:"user created succefully ",
            newuser  
        })



    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"internal server error in register api"
        })
    }
}


exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "all field are required",
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "email not exist",
      });
    }

    const checkpassword = await user.comparePassword(password);

    if (!checkpassword) {
      return res.status(400).json({
        message: "wrong password",
      });
    }

    const payload = {
      email: user.email,
      id: user._id,
      role: user.role,
    };

    const token = generatToken(payload);

    return res.status(200).json({
      message: "user login successfully",
      token,
    });

  } catch (err) {
    return res.status(500).json({
      message: "server error",
    });
  }
};





