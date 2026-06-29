const BookModel= require('../models/bookModel')

exports.createBook= async (req,res)=>{
    try{
        const {tittle,author,category,quantity, image}= req.body

        if(!tittle || !author||!category|| !quantity ||!image){
            return res.status(400).json({
                message:"all fields are require"
            })
        }

         // Quantity Validation
    if (quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be greater than 0",
      });
    }
        
        const existBook= await BookModel.findOne({tittle})
        if(existBook){
            return res.status(400).json({
                message:"book already established"
            })
        }

        const newbook= await BookModel.create({
            tittle,
            author,
            category,
            quantity,
            availabelCopies: quantity,
             image

        })

        res.status(201).json({
            message:"book has entered",
            newbook

        })


    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:"internal server errror"
        })

    }

}



exports.getbook = async (req, res) => {
  try {

    const { search = "", page = 1, limit = 20 } = req.query;

    const filter = {
      $or: [
        { tittle: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        {category:{$regex:search,$options:"i"}}
      ]
    };

    const options = {
      page: parseInt(page),
      limit: parseInt(limit)
    };

    const books = await BookModel.paginate(filter, options);

    if (books.docs.length === 0) {
      return res.status(200).json({
        message: "No books found"
      });
    }

    res.status(200).json(books);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};



exports.getsingleBook= async (req,res)=>{
    try{

        const book= await BookModel.findById(req.params.id)

        if(!book){
            return res.status(404).json({
                success:false,
                message:"book not found"
            })
        }

        res.status(200).json({
            success:true,
            book
        })


    }
    catch(err){
      res.status(500).json({
      success: false,
      message: err.message
    });
    }
}



exports.updatebook= async(req,res)=>{
    try{
       
        const {tittle, category, author,quantity}= req.body

        const book= await BookModel.findByIdAndUpdate(req.params.id,
            {
                tittle,
                category,
                author,
                quantity

            }
            ,{
            new:true,
            runValidators:true         
        })

        if(!book){
            return res.status(404).json({
                message:"book is not found"
            })
        }

        res.status(200).json({
            message:"book updated succfully",
            book

        })

    }
    catch(err){
           res.status(500).json({
           success: false,
           message: err.message
    });
    }
}


exports.deletebook = async(req,res)=>{
    try{
        const book= await BookModel.findByIdAndDelete(req.params.id)
        if(!book){
            return res.status(400).json({
                message:"book not found"
            })
        }

        res.status(200).json({
            message:"user deleted succfully",


        })

    }
    catch(err){
        console.log(err)
         res.status(500).json({
           success: false,
           message: err.message
    });


    }
}