import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import { config } from "dotenv";
import userRouter from './Router/user.js';
import productRouter from './Router/product.js';
import cartRouter from "./Router/cart.js"; 



const app = express();

app.use(bodyParser.json())

//env_setup
config({ path: ".env" })


//home route
app.get('/', (req, res) => {
    res.json({
        message: "this is a mesage"
    })
})

//user register
app.use('/api/user', userRouter)

//add product
app.use('/api/product', productRouter)


//cart router
app.use('/api/cart', cartRouter)





mongoose.connect(process.env.MONGO_URI, {
    dbName: "E_Commerce"
}
).then(() => console.log("MOngodb is connected...")).catch((err) => console.log(err))



const port = process.env.PORT;
app.listen(port, () => console.log(`port is running on ${port}`))