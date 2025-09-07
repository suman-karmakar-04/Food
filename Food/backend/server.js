import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
import adminRouter from "./routes/adminallorder.js"




const app = express()
const port = 4000


app.use(express.json())
app.use(cors())


//bd connection
connectDB();

//api endpoint
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)
app.use("/api/adminorder",adminRouter)


app.get("/",(req,res)=>{
    res.send("API Working")
})


app.listen(port,()=>{
   console.log(`Server Started on http://localhost:${port}`)
})

//mongodb+srv://arghabanerjee:20022006@cluster0.8elvvcp.mongodb.net/?
//mongodb+srv://arghabanerjee1902:Argha#2002@cluster0.bbdyfof.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0