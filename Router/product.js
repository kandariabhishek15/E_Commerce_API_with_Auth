import express from "express"
import { addProduct, deleteProductById, getAllProduct, getProductById, updateProductById } from "../Controller/product.js";

const router = express.Router();


//add product
//api = /api/product/add
router.post("/add", addProduct)

//get all products
//api = /api/product/all
router.get("/all", getAllProduct)

//get  products by id
//api = /api/product/:id
router.get("/:id", getProductById)

//update products by id
router.put("/:id", updateProductById)

//delete products by id
router.delete("/:id", deleteProductById)



export default router