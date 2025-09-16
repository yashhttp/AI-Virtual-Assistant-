import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            dbName :"VirtualAssistant"
        })
        console.log("MongoDB is Connected")
    } catch (error) {
        console.log(error,"error in DB")
        
    }
}

export default connectDB;