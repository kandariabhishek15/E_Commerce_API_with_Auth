import { Product } from "../Model/Product.js";

//add product
export const addProduct = async (req, res) => {
    try {

        let product = await Product.create(req.body);
        res.json({ message: "Product added successfully", product, success: true })
    } catch (error) {
        res.json(error.message)
    }
}

//get all product
export const getAllProduct = async (req, res) => {
    try {
        let products = await Product.find();
        if (!products) return res.json({ message: "no product find ", success: false })

        res.json({ message: "fetch all products.", products, success: true })

    } catch (error) {
        res.json(error.message)
    }
}

//get product by id
export const getProductById = async (req, res) => {


    const id = req.params.id
    try {
        let product = await Product.findById(id);
        if (!product) return res.json({ message: "invaild ID", success: false })

        res.json({ message: "fetch product", product, success: true })

    } catch (error) {
        res.json(error.message)
    }

}

//get updateproduct by id
export const updateProductById = async (req, res) => {
    const id = req.params.id
    try {
        let updateProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });
        if (!updateProduct) return res.json({ message: "invaild ID", success: false })

        res.json({ message: "product updated done...", updateProduct, success: true })

    } catch (error) {
        res.json(error.message)
    }

}

//get deleteproduct by id
export const deleteProductById = async (req, res) => {
    const id = req.params.id
    try {
        let deleteProduct = await Product.findByIdAndDelete(id);
        if (!deleteProduct) return res.json({ message: "invaild ID", success: false })

        res.json({ message: "product has been  deleted done...",  success: true })

    } catch (error) {
        res.json(error.message)
    }

}