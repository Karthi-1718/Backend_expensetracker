const mongoose=require('mongoose');
require('dotenv').config();

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGOURL);
        console.log(" mongo db connected");
        
    } catch (error) {
        console.log(" mongo db connection error",error);
        
    }
}

module.exports=connectDB;
