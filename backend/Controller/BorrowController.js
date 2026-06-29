const BorrowModel= require('../models/borrowModel')
const BookModel= require('../models/bookModel')




        // 1 check karo bookmodel mein book hai ke nhi 
        // 2 check karo availabel copies kitni hai
        // 3 check karo userne phele yeh book borrow toh nhi kar rkhi hai
        // 4 borrow record banao 
        // 5 available copies ko kam karo 
        // 6 response bhjo 


exports.borrwoBook= async (req,res)=>{
    try{
       
        const {bookid}= req.params

        const book= await BookModel.findById(bookid)
        if(!book){
            return res.status(404).json({
                mesaage:"book not found"
            })
        }

        const avilabelcopies= book.availabelCopies
        if(avilabelcopies<=0){
           return res.status(400).json({
                message:"book outof stock "
            })
        }

        const alredayBorrowed= await BorrowModel.findOne({
            user:req.user.id,
            book:bookid,
            status:"issued"
        })

        if(alredayBorrowed){
            return res.status(400).json({
                message:"you already borrowed this book"
            })
        }

        const borrow= await BorrowModel.create({
            user:req.user.id,
            book:bookid
        })

        book.availabelCopies-=1
        await book.save()


        return res.status(201).json({
            success:true,
            message:"book borrowed succfully",
            borrow
        })

  
        

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message:'internal server errro'
        })
    }
}
exports.returnBook = async (req, res) => {
  try {

    const { borrowId } = req.params;

    const borrow = await BorrowModel.findById(borrowId);

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: "Borrow record not found",
      });
    }

    if (borrow.status === "returned") {
      return res.status(400).json({
        success: false,
        message: "Book already returned",
      });
    }

    borrow.status = "returned";
    borrow.returndate = Date.now();

    await borrow.save();

    const book = await BookModel.findById(borrow.book);

    if (book) {
      book.availabelCopies += 1;
      await book.save();
    }

    return res.status(200).json({
      success: true,
      message: "Book returned successfully",
      borrow,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

exports.myBorrowedBooks = async (req, res) => {
    try {

        const books = await BorrowModel.find({
            user: req.user.id,
            status: "issued"
        }).populate("book");  //Borrow collection mein sirf Book ki ObjectId store hoti hai. 
                             // Populate use karke related Book document fetch karte hain taaki frontend ko book details mil sake.

        res.status(200).json({
            success: true,
            count: books.length,
            borrows:books
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};



