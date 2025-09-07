import mongoose from "mongoose";


 export const connectDB = async () => {
   await mongoose.connect('mongodb+srv://ankushsingha777:12332177@cluster0.rc1zjxf.mongodb.net/food').then(()=>console.log("Db connected"))
}