import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: String,
    email: String,
    profileImage: String
})
 const Product = mongoose.model("Product", productSchema)

 export default Product