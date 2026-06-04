const  mongoose = require("mongoose");
require("dotenv").config();
const  connectDB  = async()=>{
    try{
    await  mongoose.connect(process.env.MONGO_URL)
    console.log("mongo db  is  connected ...!!");

    }catch(err){
      
        console.log(err.message);
           process.exit(1);
    }
}



module.exports = connectDB

