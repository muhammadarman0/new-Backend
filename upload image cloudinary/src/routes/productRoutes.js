import express from "express"
import upload from "../multer/uploadImg.js"

const productRoutes = express.Router()

productRoutes.post("/single",upload.single("productImage"),singleImgUploadController)